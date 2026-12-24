// Run with: node --test tests/
const test = require('node:test'), assert = require('node:assert');
const load = require('./harness');

const num = s => Number(String(s).replace(/−/g, '-').replace(/\s/g, ''));
const SUP = {'²': 2, '³': 3};
/** Reads a polynomial such as "−2x³ + x² − 5x" back into a function. */
function poly(text) {
  const t = text.replace(/−/g, '-').replace(/\s/g, ''), terms = t.match(/[+-]?[^+-]+/g);
  const parts = terms.map(m => {
    const x = m.match(/^([+-]?)(\d*)(x?)([²³]?)$/);
    assert.ok(x, 'unreadable term ' + m + ' in ' + text);
    const c = (x[1] === '-' ? -1 : 1) * (x[2] === '' ? 1 : Number(x[2]));
    return [c, x[3] ? (SUP[x[4]] || 1) : 0];
  });
  return v => parts.reduce((s, [c, p]) => s + c * v ** p, 0);
}

test('every generator marks its own model answer correct and prints clean text', () => {
  const {ctx} = load();
  for (const [id, t] of Object.entries(ctx.TOPICS)) {
    for (let i = 0; i < 3000; i++) {
      const q = t.make();
      const all = [q.text, q.show, ...q.solution].join(' ');
      assert.ok(!/NaN|undefined|Infinity|\+ −|− −|\+ -|- -/.test(all), `${id}: ${all}`);
      assert.ok(ctx.mark_(q.answer, q.show), `${id}: "${q.show}" rejected for ${q.text}`);
      assert.ok(!ctx.mark_(q.answer, ''), id);
      assert.ok(!ctx.mark_(q.answer, '987654321'), id);
    }
  }
});

test('answers agree with an independent numerical check of the question', () => {
  const {ctx} = load();
  const make = id => ctx.TOPICS[id].make();
  for (let i = 0; i < 2000; i++) {
    let q = make('quadratics');
    let f = poly(q.text.match(/Solve (.*) = 0/)[1]);
    for (const r of q.answer.v) assert.strictEqual(f(r), 0, q.text);

    q = make('stationary');
    f = poly(q.text.match(/y = (.*)\./)[1]);
    for (const r of q.answer.v) assert.ok(Math.abs(f(r + 1e-5) - f(r - 1e-5)) / 2e-5 < 1e-3, q.text);

    q = make('gradient');
    let m = q.text.match(/y = (.*) at x = (-?\d+)/);
    f = poly(m[1]);
    const p = num(m[2]);
    assert.ok(Math.abs((f(p + 1e-5) - f(p - 1e-5)) / 2e-5 - q.answer.v) < 1e-3, q.text);

    q = make('integration');
    m = q.text.match(/of \((.*)\) with respect to x from (\d+) to (\d+)/);
    f = poly(m[1]);
    const a = num(m[2]), b = num(m[3]), mid = (a + b) / 2;
    assert.ok(Math.abs((b - a) / 6 * (f(a) + 4 * f(mid) + f(b)) - q.answer.v) < 1e-9, q.text);

    q = make('simultaneous');
    m = q.text.match(/Solve (.*) = (-?\d+) and (.*) = (-?\d+)\. Give/);
    const [x, y] = q.answer.v;
    for (const [lhs, rhs] of [[m[1], m[2]], [m[3], m[4]]]) {
      const c = lhs.replace(/−/g, '-').replace(/\s/g, '').match(/^(-?\d*)x(?:([+-]\d*)y)?$/);
      const k = s => s === undefined ? 0 : s === '' || s === '+' ? 1 : s === '-' ? -1 : Number(s);
      assert.strictEqual(k(c[1]) * x + k(c[2]) * y, Number(rhs), q.text);
    }
  }
});

test('typed answers are read the way a student would write them', () => {
  const {ctx} = load();
  const one = v => ({kind: 'num', v, tol: 1e-9}), set = v => ({kind: 'set', v, tol: 1e-9});
  assert.ok(ctx.mark_(one(0.75), '3/4'));
  assert.ok(ctx.mark_(one(-4), 'x = −4'));
  assert.ok(ctx.mark_(one(1250), '1,250'));
  assert.ok(ctx.mark_(one(12), '12 cm²'));
  assert.ok(ctx.mark_(set([2, -3]), 'x = -3 or x = 2'));
  assert.ok(ctx.mark_(set([6, -6]), '±6'));
  assert.ok(!ctx.mark_(set([2, -3]), '2'));
  assert.ok(!ctx.mark_({kind: 'list', v: [2, -3], tol: 0}, '-3, 2'));
  assert.ok(!ctx.mark_(one(4), '2+2'));
  assert.ok(!ctx.mark_(one(0), '1/0'));
});

test('only enrolled people can sign in, and codes cannot be guessed at leisure', () => {
  const s = load();
  assert.ok(s.call({action: 'requestCode', email: 'stranger@example.com'}).ok);
  assert.strictEqual(s.mail.length, 0);
  s.call({action: 'requestCode', email: 'teacher@example.com'});
  const code = s.mail[0].body.match(/\d{6}/)[0];
  const wrong = code === '000000' ? '111111' : '000000';
  for (let i = 0; i < 5; i++) assert.ok(!s.call({action: 'verifyCode', email: 'teacher@example.com', code: wrong}).ok);
  assert.ok(!s.call({action: 'verifyCode', email: 'teacher@example.com', code}).ok, 'code dies after 5 wrong tries');
  for (let i = 0; i < 4; i++) s.call({action: 'requestCode', email: 'teacher@example.com'});
  assert.ok(!s.call({action: 'requestCode', email: 'teacher@example.com'}).ok, 'sixth request in an hour');
  assert.ok(!s.call({action: 'home', token: 'made-up'}).ok);
  assert.ok(!s.call({action: 'toString'}).ok);
});

test('roles, privacy of answers, marking and removal', () => {
  const s = load();
  const teacher = s.signIn('teacher@example.com');
  assert.ok(s.call({action: 'teacherAdd', token: teacher, name: '=HYPERLINK("x")', email: 'A@example.com'}).ok);
  assert.ok(s.call({action: 'teacherAdd', token: teacher, name: 'B', email: 'b@example.com'}).ok);
  assert.ok(s.tabs.Students.rows[2][1].startsWith("'="), 'formula neutralised');
  const a = s.signIn('a@example.com'), b = s.signIn('b@example.com');

  for (const action of ['teacherOverview', 'teacherAdd', 'teacherSetActive', 'teacherAssign'])
    assert.strictEqual(s.call({action, token: a, role: 'teacher', email: 'c@example.com', name: 'C'}).error, 'Not allowed.');

  const {id} = s.call({action: 'build', token: a, course: 'ig0580', topics: ['linear', 'ratio'], count: 6});
  const open = s.call({action: 'open', token: a, id});
  assert.strictEqual(open.questions.length, 6);
  assert.ok(open.questions.every(q => !('show' in q) && !('solution' in q) && !('answer' in q)));
  assert.ok(!s.call({action: 'open', token: b, id}).ok, 'another student cannot read it');
  assert.ok(!s.call({action: 'submit', token: teacher, id, answers: []}).ok);

  const stored = JSON.parse(s.tabs.Tests.rows[1][8]).questions;
  const answers = stored.map((q, i) => i === 0 ? 'no idea' : q.show);
  const done = s.call({action: 'submit', token: a, id, answers});
  assert.strictEqual(done.score, done.max - stored[0].marks);
  assert.ok(done.questions[0].show && !done.questions[0].right);
  assert.strictEqual(s.call({action: 'submit', token: a, id, answers: stored.map(q => q.show)}).score, done.score, 'no second go');
  assert.ok(s.call({action: 'home', token: a}).topics.length);

  assert.strictEqual(s.call({action: 'teacherAssign', token: teacher, email: '*', course: 'ibaa', topics: ['logs'], count: 5}).count, 2);
  assert.ok(s.call({action: 'home', token: b}).tests[0].assigned);
  assert.ok(!s.call({action: 'build', token: b, course: 'ig0580', topics: ['logs']}).ok, 'topic not in course');

  s.tabs.MyQuestions.appendRow(['ig0580', 'Bearings', 'Bearing of A from B?', 250, 2, '070 + 180']);
  const mine = s.call({action: 'build', token: b, course: 'ig0580', topics: ['my:Bearings'], count: 5});
  assert.strictEqual(s.call({action: 'submit', token: b, id: mine.id, answers: ['250°']}).score, 2);

  s.call({action: 'teacherSetActive', token: teacher, email: 'a@example.com', active: false});
  assert.strictEqual(s.call({action: 'home', token: a}).code, 'auth');
  s.call({action: 'signOut', token: b});
  assert.strictEqual(s.call({action: 'home', token: b}).code, 'auth');
});

test('every course can build a full-length test', () => {
  const s = load(), teacher = s.signIn('teacher@example.com');
  for (const c of s.call({action: 'home', token: teacher}).courses) {
    const r = s.call({action: 'build', token: teacher, course: c.id, topics: c.topics.map(t => t.id), count: 25});
    assert.ok(r.ok, c.id + ' ' + r.error);
    assert.strictEqual(s.call({action: 'open', token: teacher, id: r.id}).questions.length, 25, c.id);
  }
});

test('a script on its own makes its sheet once and keeps using it', () => {
  const s = load({standalone: true});
  s.ctx.setup();
  assert.deepStrictEqual(s.created, ['Infinity Portal']);
  assert.ok(s.signIn('teacher@example.com'));
});
