/**
 * Infinity Mathematics student portal: a Google Apps Script web app bound to its own Google Sheet.
 * Setup steps are in SETUP.md.
 *
 * The browser can only call the actions listed in API below. It never reads or writes the sheet
 * directly, and its role is looked up here on every request. Answers and solutions are not sent
 * until a test has been submitted.
 */
var SHEETS = {
  Students: ['email', 'name', 'role', 'active', 'added'],
  Sessions: ['key', 'email', 'expires'],
  Tests: ['id', 'email', 'course', 'created', 'submitted', 'score', 'max', 'assigned', 'payload'],
  MyQuestions: ['course', 'topic', 'question', 'answer', 'marks', 'solution']
};
var SESSION_DAYS = 14, CODE_SECONDS = 600, MAX_QUESTIONS = 25;

/** Run once from the editor. The account that runs it becomes the teacher. */
function setup() {
  var ss = book_();
  if (!ss) { // a script on its own, not opened from a sheet: make the sheet once and remember it
    ss = SpreadsheetApp.create('Infinity Portal');
    PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());
  }
  Object.keys(SHEETS).forEach(function (n) {
    var sh = ss.getSheetByName(n) || ss.insertSheet(n);
    if (sh.getLastRow() === 0) sh.appendRow(SHEETS[n]);
  });
  var me = Session.getEffectiveUser().getEmail().toLowerCase();
  if (!findStudent_(me)) sheet_('Students').appendRow([me, 'Teacher', 'teacher', 'yes', Date.now()]);
  MailApp.getRemainingDailyQuota(); // asks for the email permission now
}

function doPost(e) {
  var out, lock = LockService.getScriptLock();
  try {
    var body = JSON.parse(e.postData.contents);
    var action = String(body.action);
    if (!Object.prototype.hasOwnProperty.call(API, action)) throw fail_('Unknown request.');
    lock.waitLock(20000);
    var user = null;
    if (action !== 'requestCode' && action !== 'verifyCode') {
      user = userFor_(body.token);
      if (!user) throw fail_('Please sign in again.', 'auth');
      if (/^teacher/.test(action) && user.role !== 'teacher') throw fail_('Not allowed.');
    }
    out = API[action](body, user) || {};
    out.ok = true;
  } catch (err) {
    if (!err.expected) console.error((err && err.stack) || err);
    out = {ok: false, error: err.expected ? err.message : 'Something went wrong. Please try again.', code: err.code || ''};
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function fail_(msg, code) { var e = new Error(msg); e.expected = true; e.code = code; return e; }

// ---------- sheet helpers ----------
function book_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss) return ss;
  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  return id ? SpreadsheetApp.openById(id) : null;
}
function sheet_(n) { return book_().getSheetByName(n); }
function rows_(n) {
  var v = sheet_(n).getDataRange().getValues(), head = v.shift();
  return v.map(function (r, i) {
    var o = {_row: i + 2};
    head.forEach(function (h, j) { o[h] = r[j]; });
    return o;
  });
}
function set_(n, row, col, value) { sheet_(n).getRange(row, SHEETS[n].indexOf(col) + 1).setValue(value); }
/** Stops typed text being read by Sheets as a formula. */
function clean_(s, max) {
  s = String(s === undefined || s === null ? '' : s).slice(0, max || 100).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function email_(s) {
  s = String(s || '').trim().toLowerCase();
  return /^[a-z0-9][a-z0-9._%+\-]*@[a-z0-9.\-]+\.[a-z]{2,}$/.test(s) && s.length <= 100 ? s : '';
}
function emailOf_(row) { return String(row.email).trim().toLowerCase(); }
function findStudent_(email) {
  return rows_('Students').filter(function (s) { return emailOf_(s) === email; })[0] || null;
}
function isActive_(s) { return !!s && String(s.active).trim().toLowerCase() !== 'no'; }
function isTeacher_(s) { return String(s.role).trim().toLowerCase() === 'teacher'; }

// ---------- sign-in ----------
function hash_(s) {
  return 'h_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s));
}
function userFor_(token) {
  if (!token) return null;
  var key = hash_(String(token));
  var s = rows_('Sessions').filter(function (r) { return r.key === key; })[0];
  if (!s || Number(s.expires) < Date.now()) return null;
  var st = findStudent_(emailOf_(s));
  if (!isActive_(st)) return null;
  return {email: emailOf_(s), name: String(st.name), role: isTeacher_(st) ? 'teacher' : 'student'};
}

var API = {
  requestCode: function (b) {
    var email = email_(b.email);
    if (!email) throw fail_('Enter a valid email address.');
    var cache = CacheService.getScriptCache();
    var sent = Number(cache.get('sent_' + email) || 0);
    if (sent >= 5) throw fail_('Too many codes requested. Please try again in an hour.');
    cache.put('sent_' + email, String(sent + 1), 3600);
    // Same reply whether or not the address is enrolled.
    if (isActive_(findStudent_(email))) {
      var code = String(100000 + (parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16) % 900000));
      cache.put('code_' + email, JSON.stringify({h: hash_(code), tries: 0, until: Date.now() + CODE_SECONDS * 1000}), CODE_SECONDS);
      MailApp.sendEmail(email, 'Your Infinity Mathematics sign-in code: ' + code,
        'Your sign-in code is ' + code + '. It works for 10 minutes.\n\nIf you did not ask for it, ignore this email.');
    }
    return {};
  },

  verifyCode: function (b) {
    var email = email_(b.email), cache = CacheService.getScriptCache();
    var rec = JSON.parse(cache.get('code_' + email) || 'null');
    var bad = fail_('That code is wrong or has expired.');
    if (!rec || rec.until < Date.now()) throw bad;
    if (rec.h !== hash_(String(b.code || '').trim())) {
      rec.tries++;
      if (rec.tries >= 5) cache.remove('code_' + email);
      else cache.put('code_' + email, JSON.stringify(rec), Math.max(1, Math.round((rec.until - Date.now()) / 1000)));
      throw bad;
    }
    cache.remove('code_' + email);
    var sh = sheet_('Sessions');
    rows_('Sessions').reverse().forEach(function (r) { if (Number(r.expires) < Date.now()) sh.deleteRow(r._row); });
    var token = Utilities.getUuid() + Utilities.getUuid();
    sh.appendRow([hash_(token), email, Date.now() + SESSION_DAYS * 864e5]);
    return {token: token};
  },

  signOut: function (b) {
    var key = hash_(String(b.token));
    rows_('Sessions').reverse().forEach(function (r) { if (r.key === key) sheet_('Sessions').deleteRow(r._row); });
  },

  home: function (b, u) {
    var mine = rows_('Tests').filter(function (t) { return t.email === u.email; }).reverse();
    var custom = customQuestions_();
    return {
      user: u,
      courses: Object.keys(COURSES).map(function (id) {
        var topics = Object.keys(TOPICS).filter(function (k) { return TOPICS[k].courses.indexOf(id) >= 0; })
          .map(function (k) { return {id: k, name: TOPICS[k].name}; });
        custom.forEach(function (q) {
          if (q.course === id && !topics.some(function (t) { return t.id === 'my:' + q.topic; })) {
            topics.push({id: 'my:' + q.topic, name: q.topic + ' (from your teacher)'});
          }
        });
        return {id: id, name: COURSES[id], topics: topics};
      }),
      tests: mine.map(summary_),
      topics: topicScores_(mine)
    };
  },

  build: function (b, u) { return {id: createTest_(u.email, b, false)}; },

  open: function (b, u) { return view_(testFor_(b.id, u)); },

  submit: function (b, u) {
    var t = testFor_(b.id, u);
    if (t.email !== u.email) throw fail_('Only the student can submit this test.');
    if (t.submitted) return view_(t);
    var p = JSON.parse(t.payload), answers = Array.isArray(b.answers) ? b.answers : [], score = 0;
    p.answers = p.questions.map(function (q, i) { return String(answers[i] || '').slice(0, 80); });
    p.right = p.questions.map(function (q, i) {
      var ok = mark_(q.answer, p.answers[i]);
      if (ok) score += q.marks;
      return ok;
    });
    t.submitted = Date.now(); t.score = score; t.payload = JSON.stringify(p);
    set_('Tests', t._row, 'submitted', t.submitted);
    set_('Tests', t._row, 'score', score);
    set_('Tests', t._row, 'payload', t.payload);
    return view_(t);
  },

  teacherOverview: function () {
    var tests = rows_('Tests');
    return {students: rows_('Students').filter(function (s) { return !isTeacher_(s) && emailOf_(s); }).map(function (s) {
      var own = tests.filter(function (t) { return t.email === emailOf_(s); }).reverse();
      return {email: emailOf_(s), name: String(s.name), active: isActive_(s), tests: own.map(summary_), topics: topicScores_(own)};
    })};
  },

  teacherAdd: function (b) {
    var email = email_(b.email), name = clean_(b.name, 60);
    if (!email || !name) throw fail_('Enter a name and a valid email.');
    var s = findStudent_(email);
    if (s) { set_('Students', s._row, 'active', 'yes'); set_('Students', s._row, 'name', name); }
    else sheet_('Students').appendRow([email, name, 'student', 'yes', Date.now()]);
  },

  teacherSetActive: function (b) {
    var s = findStudent_(email_(b.email));
    if (!s || isTeacher_(s)) throw fail_('Student not found.');
    set_('Students', s._row, 'active', b.active ? 'yes' : 'no');
  },

  teacherAssign: function (b) {
    var to = rows_('Students').filter(function (s) {
      return !isTeacher_(s) && isActive_(s) && emailOf_(s) && (b.email === '*' || emailOf_(s) === b.email);
    });
    if (!to.length) throw fail_('Choose a student.');
    to.forEach(function (s) { createTest_(emailOf_(s), b, true); });
    return {count: to.length};
  }
};

// ---------- tests ----------
/** Questions the teacher typed into the MyQuestions tab. */
function customQuestions_() {
  return rows_('MyQuestions').filter(function (r) {
    return COURSES.hasOwnProperty(String(r.course).trim()) && String(r.topic).trim() &&
      String(r.question).trim() && String(r.answer).trim();
  }).map(function (r) {
    var ans = String(r.answer).trim(), parts = parse_(ans), kind = !parts ? 'text' : parts.length > 1 ? 'set' : 'num';
    return {
      course: String(r.course).trim(), topic: String(r.topic).trim(), text: String(r.question).trim(),
      marks: Math.min(20, Math.max(1, Math.round(Number(r.marks)) || 2)),
      answer: kind === 'text' ? {kind: 'text', v: ans} : {kind: kind, v: kind === 'num' ? parts[0] : parts, tol: 1e-6},
      show: ans, solution: String(r.solution || '').split('\n').filter(String)
    };
  });
}

function createTest_(email, b, assigned) {
  var course = String(b.course);
  if (!COURSES.hasOwnProperty(course)) throw fail_('Choose a course.');
  var count = Math.min(MAX_QUESTIONS, Math.max(1, Math.round(Number(b.count)) || 10));
  var custom = customQuestions_().filter(function (q) { return q.course === course; });
  var pools = (Array.isArray(b.topics) ? b.topics : []).map(function (id) {
    id = String(id);
    if (id.indexOf('my:') === 0) {
      var list = custom.filter(function (q) { return 'my:' + q.topic === id; })
        .sort(function () { return Math.random() - 0.5; });
      return list.length ? {name: list[0].topic, next: function () { return list.pop(); }} : null;
    }
    if (!TOPICS.hasOwnProperty(id) || TOPICS[id].courses.indexOf(course) < 0) return null;
    return {name: TOPICS[id].name, next: TOPICS[id].make};
  }).filter(Boolean).sort(function () { return Math.random() - 0.5; });
  if (!pools.length) throw fail_('Choose at least one topic.');

  var questions = [], seen = {}, i = 0, misses = 0;
  while (questions.length < count && misses < 40) {
    var pool = pools[i++ % pools.length], q = pool.next();
    if (!q || seen[q.text]) { misses++; continue; }
    seen[q.text] = 1;
    questions.push({topic: pool.name, text: q.text, marks: q.marks, answer: q.answer, show: q.show, solution: q.solution});
  }
  var max = questions.reduce(function (s, q) { return s + q.marks; }, 0);
  var id = 't_' + Utilities.getUuid();
  var payload = JSON.stringify({questions: questions});
  if (payload.length > 45000) throw fail_('That test is too long. Choose fewer questions.'); // cell limit is 50,000
  sheet_('Tests').appendRow([id, email, course, Date.now(), '', '', max, assigned ? 'yes' : '', payload]);
  return id;
}

function testFor_(id, u) {
  var t = rows_('Tests').filter(function (r) { return r.id === id; })[0];
  if (!t || (t.email !== u.email && u.role !== 'teacher')) throw fail_('Test not found.');
  return t;
}
function summary_(t) {
  return {id: t.id, course: COURSES[t.course] || t.course, created: Number(t.created), done: !!t.submitted,
    score: t.submitted ? Number(t.score) : null, max: Number(t.max), assigned: t.assigned === 'yes'};
}
/** Answers and solutions are only included once the test has been submitted. */
function view_(t) {
  var p = JSON.parse(t.payload), done = !!t.submitted, out = summary_(t);
  out.questions = p.questions.map(function (q, i) {
    var o = {topic: q.topic, text: q.text, marks: q.marks};
    if (done) { o.yours = p.answers[i]; o.right = p.right[i]; o.show = q.show; o.solution = q.solution; }
    return o;
  });
  return out;
}
/** Marks gained per topic, weakest first. */
function topicScores_(tests) {
  var by = {};
  tests.forEach(function (t) {
    if (!t.submitted) return;
    var p = JSON.parse(t.payload);
    p.questions.forEach(function (q, i) {
      by[q.topic] = by[q.topic] || {topic: q.topic, got: 0, of: 0};
      by[q.topic].of += q.marks;
      if (p.right[i]) by[q.topic].got += q.marks;
    });
  });
  return Object.keys(by).map(function (k) { return by[k]; })
    .sort(function (a, b) { return a.got / a.of - b.got / b.of; });
}

// ---------- marking ----------
/** Turns "x = 2 or x = -3", "3/4" or "45°" into numbers, or null if any part is not a number. */
function parse_(s) {
  s = String(s).toLowerCase().replace(/−/g, '-').replace(/(\d),(?=\d{3}(?!\d))(?=\d{3}\.)/g, '$1')
    .replace(/±\s*([\d.\/]+)/g, '$1, -$1').replace(/\bor\b|\band\b|;/g, ',').replace(/[a-z]\s*=/g, '')
    .replace(/cm[²³23]?|degrees|°|%|£|\$|₹|[()]/g, '');
  var parts = s.split(',').map(function (x) { return x.replace(/\s+/g, ''); }).filter(String);
  if (!parts.length) return null;
  var nums = parts.map(function (x) {
    var m = x.match(/^(-?(?:\d+\.?\d*|\.\d+))(?:\/(-?(?:\d+\.?\d*|\.\d+)))?$/);
    return m ? Number(m[1]) / (m[2] === undefined ? 1 : Number(m[2])) : NaN;
  });
  return nums.every(isFinite) ? nums : null;
}
function mark_(a, given) {
  if (a.kind === 'text') {
    var n = function (x) { return String(x).toLowerCase().replace(/\s+/g, ''); };
    return n(given) === n(a.v);
  }
  var got = parse_(given);
  // A single number may be written with a thousands separator, such as 1,250.
  if (a.kind === 'num' && /^\s*-?\d{1,3}(,\d{3})+(\.\d+)?\s*$/.test(String(given))) got = parse_(String(given).replace(/,/g, ''));
  if (!got) return false;
  var near = function (x, y) { return Math.abs(x - y) <= a.tol + 1e-12 * Math.abs(y); };
  if (a.kind === 'num') return got.length === 1 && near(got[0], a.v);
  if (got.length !== a.v.length) return false;
  var want = a.v.slice(), have = got.slice();
  if (a.kind === 'set') { var by = function (x, y) { return x - y; }; want.sort(by); have.sort(by); }
  return want.every(function (w, i) { return near(have[i], w); });
}
