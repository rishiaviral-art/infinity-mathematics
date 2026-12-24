(function () {
  "use strict";
  var API = window.PORTAL_API || "";
  var app = document.getElementById("app"), who = document.getElementById("who");
  var KEY = "infinity_portal_token";
  var home = null;

  function store(v) {
    try {
      if (v === undefined) return localStorage.getItem(KEY) || "";
      if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY);
    } catch (e) {}
    if (v !== undefined) memory = v;
    return memory;
  }
  var memory = "";
  function token() { return memory || store(); }

  /** Builds an element. Text is always set as text, never as HTML. */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] !== undefined) el.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    });
    [].slice.call(arguments, 2).forEach(function add(c) {
      if (Array.isArray(c)) c.forEach(add);
      else if (c !== null && c !== undefined && c !== false) el.appendChild(c.nodeType ? c : document.createTextNode(c));
    });
    return el;
  }
  function show() {
    app.replaceChildren.apply(app, [].slice.call(arguments).flat().filter(Boolean));
    window.scrollTo(0, 0);
  }
  function say(text, good) {
    var old = app.querySelector(".msg");
    if (old) old.remove();
    var m = h("div", {class: "msg" + (good ? " good" : ""), role: good ? "status" : "alert"}, text);
    app.prepend(m);
    m.scrollIntoView({block: "nearest"});
  }

  function call(action, data) {
    var body = Object.assign({action: action, token: token()}, data || {});
    // Sent as plain text so that the browser does not need a CORS preflight, which Apps Script cannot answer.
    return fetch(API, {method: "POST", body: JSON.stringify(body)})
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .catch(function () { throw new Error("Could not reach the server. Check your connection and try again."); })
      .then(function (out) {
        if (out.ok) return out;
        if (out.code === "auth") { store(""); loginView(); }
        throw new Error(out.error);
      });
  }
  /** Runs a request with the button disabled, showing any error. */
  function run(button, promiseFn) {
    if (button) button.disabled = true;
    return promiseFn().catch(function (e) { say(e.message); }).then(function () { if (button) button.disabled = false; });
  }
  function form(fields, label, onsubmit) {
    var btn = h("button", {type: "submit"}, label);
    return h("form", {onsubmit: function (e) { e.preventDefault(); run(btn, onsubmit); }}, fields, h("div", {class: "actions"}, btn));
  }
  function date(ms) { return new Date(ms).toLocaleDateString("en-GB", {day: "numeric", month: "short", year: "numeric"}); }

  // ---------- sign in ----------
  function loginView() {
    who.replaceChildren();
    var email = h("input", {type: "email", id: "email", autocomplete: "email", required: true});
    show(h("div", {class: "card narrow"}, h("h1", {}, "Student login"),
      h("p", {class: "muted"}, "Use the email address your teacher added for you. We will send you a one-time code."),
      form([h("label", {for: "email"}, "Email"), email], "Send my code", function () {
        return call("requestCode", {email: email.value}).then(function () { codeView(email.value); });
      })));
    email.focus();
  }
  function codeView(email) {
    var code = h("input", {id: "code", inputmode: "numeric", autocomplete: "one-time-code", maxlength: "6", required: true});
    show(h("div", {class: "card narrow"}, h("h1", {}, "Enter your code"),
      h("p", {class: "muted"}, "If " + email + " is enrolled, a 6-digit code is on its way. It works for 10 minutes."),
      form([h("label", {for: "code"}, "Code"), code], "Sign in", function () {
        return call("verifyCode", {email: email, code: code.value}).then(function (out) { store(out.token); return loadHome(); });
      }),
      h("div", {class: "actions"}, h("button", {class: "plain", onclick: loginView}, "Use a different email"))));
    code.focus();
  }

  // ---------- home ----------
  function loadHome() {
    return call("home").then(function (out) { home = out; homeView(); });
  }
  function header() {
    who.replaceChildren(
      h("button", {class: "plain", onclick: function () { run(null, loadHome); }}, "Home"),
      home.user.role === "teacher" ? h("button", {class: "plain", onclick: function () { run(null, teacherView); }}, "Students") : "",
      h("button", {class: "plain", onclick: function () {
        call("signOut").catch(function () {}).then(function () { store(""); loginView(); });
      }}, "Sign out"));
  }

  /** Course, topic and length pickers, used by students and by the teacher when setting work. */
  function builder(label, onbuild) {
    var course = h("select", {id: "course"}, home.courses.map(function (c) { return h("option", {value: c.id}, c.name); }));
    var count = h("select", {id: "count"}, [5, 10, 15, 20, 25].map(function (n) {
      return h("option", {value: n, selected: n === 10}, n + " questions");
    }));
    var chips = h("div", {class: "chips"});
    function fill() {
      var c = home.courses.filter(function (x) { return x.id === course.value; })[0];
      chips.replaceChildren.apply(chips, c.topics.map(function (t) {
        return h("label", {}, h("input", {type: "checkbox", value: t.id}), t.name);
      }));
    }
    course.addEventListener("change", fill);
    fill();
    function all() {
      var boxes = chips.querySelectorAll("input"), on = [].some.call(boxes, function (b) { return !b.checked; });
      boxes.forEach(function (b) { b.checked = on; });
    }
    return form([
      h("label", {for: "course"}, "Course"), course,
      h("label", {}, "Topics"), h("button", {type: "button", class: "plain", onclick: all}, "Select all / none"), chips,
      h("label", {for: "count"}, "Length"), count
    ], label, function () {
      var topics = [].map.call(chips.querySelectorAll("input:checked"), function (b) { return b.value; });
      if (!topics.length) return Promise.reject(new Error("Choose at least one topic."));
      return onbuild({course: course.value, topics: topics, count: Number(count.value)});
    });
  }

  function testRow(t) {
    return h("div", {class: "row"},
      h("div", {}, h("div", {}, t.course, t.assigned ? h("span", {class: "badge"}, "  Set by teacher") : ""),
        h("div", {class: "muted"}, date(t.created) + (t.done ? " · " + t.score + " / " + t.max + " marks" : " · " + t.max + " marks, not submitted"))),
      h("button", {class: "plain", onclick: function (e) { run(e.target, function () { return openTest(t.id); }); }}, t.done ? "Review" : "Start"));
  }
  function topicRows(topics) {
    return topics.map(function (t) {
      var pc = Math.round(100 * t.got / t.of);
      return h("div", {class: "row"}, h("div", {}, t.topic, h("div", {class: "muted"}, pc + "% of " + t.of + " marks")),
        h("div", {class: "bar"}, h("i", {style: "width:" + pc + "%"})));
    });
  }

  function homeView() {
    header();
    var todo = home.tests.filter(function (t) { return !t.done; }), done = home.tests.filter(function (t) { return t.done; });
    show(h("h1", {}, "Hello, " + home.user.name),
      todo.length ? h("div", {class: "card"}, h("h2", {}, "To do"), todo.map(testRow)) : null,
      h("div", {class: "card"}, h("h2", {}, "Build a test"),
        h("p", {class: "muted"}, "Fresh questions every time, marked as soon as you submit."),
        builder("Build my test", function (spec) {
          return call("build", spec).then(function (out) { return openTest(out.id); });
        })),
      home.topics.length ? h("div", {class: "card"}, h("h2", {}, "Your topics, weakest first"), topicRows(home.topics)) : null,
      done.length ? h("div", {class: "card"}, h("h2", {}, "Past tests"), done.slice(0, 20).map(testRow)) : null);
  }

  // ---------- test ----------
  function openTest(id) { return call("open", {id: id}).then(testView); }

  function draft(id, value) {
    try {
      var k = "infinity_draft_" + id;
      if (value === undefined) return JSON.parse(localStorage.getItem(k) || "[]");
      if (value) localStorage.setItem(k, JSON.stringify(value)); else localStorage.removeItem(k);
    } catch (e) {}
    return [];
  }

  function testView(t) {
    header();
    var saved = t.done ? [] : draft(t.id), inputs = [];
    var cards = t.questions.map(function (q, i) {
      var card = h("div", {class: "q"},
        h("div", {class: "top"}, h("span", {class: "muted"}, "Question " + (i + 1) + " · " + q.topic),
          h("span", {class: "muted"}, q.marks + (q.marks === 1 ? " mark" : " marks"))),
        h("p", {}, q.text));
      if (t.done) {
        card.append(
          h("div", {class: q.right ? "right" : "wrong"}, (q.right ? "Correct" : "Not correct") + " · your answer: " + (q.yours || "(blank)")),
          h("div", {class: "solution"}, h("div", {}, "Answer: " + q.show), q.solution.map(function (s) { return h("div", {}, s); })));
      } else {
        var input = h("input", {id: "a" + i, autocomplete: "off", maxlength: "80", value: saved[i] || "",
          oninput: function () { draft(t.id, inputs.map(function (x) { return x.value; })); }});
        inputs.push(input);
        card.append(h("label", {for: "a" + i}, "Your answer"), input);
      }
      return card;
    });

    var submit = t.done ? null : h("button", {onclick: function (e) {
      var blank = inputs.filter(function (x) { return !x.value.trim(); }).length;
      if (blank && !window.confirm(blank + " question(s) have no answer. Submit anyway?")) return;
      run(e.target, function () {
        return call("submit", {id: t.id, answers: inputs.map(function (x) { return x.value; })}).then(function (out) {
          draft(t.id, null);
          testView(out);
        });
      });
    }}, "Submit for marking");

    show(h("h1", {}, t.done ? "You scored " + t.score + " / " + t.max : t.course),
      h("p", {class: "muted"}, t.done ? t.course : "Fractions like 3/4 are fine. Where there are two answers, separate them with a comma."),
      h("br"), cards,
      h("div", {class: "actions"}, submit, h("button", {class: "plain", onclick: function () { window.print(); }}, "Print"),
        h("button", {class: "plain", onclick: function () { run(null, loadHome); }}, "Back to home")));
  }

  // ---------- teacher ----------
  function teacherView(note) {
    return call("teacherOverview").then(function (out) {
      header();
      var name = h("input", {id: "sname", maxlength: "60", required: true});
      var email = h("input", {id: "semail", type: "email", required: true});
      var active = out.students.filter(function (s) { return s.active; });
      var to = h("select", {id: "to"}, h("option", {value: "*"}, "All active students"),
        active.map(function (s) { return h("option", {value: s.email}, s.name); }));

      show(h("h1", {}, "Students"),
        h("div", {class: "card"}, h("h2", {}, "Add a student"),
          form([h("label", {for: "sname"}, "Name"), name, h("label", {for: "semail"}, "Email"), email], "Add student", function () {
            return call("teacherAdd", {name: name.value, email: email.value}).then(function () {
              return teacherView("Added. They can sign in now with " + email.value + ".");
            });
          })),
        h("div", {class: "card"}, h("h2", {}, "Set work"), h("label", {for: "to"}, "For"), to,
          builder("Set this work", function (spec) {
            spec.email = to.value;
            return call("teacherAssign", spec).then(function (r) {
              return teacherView("Set for " + r.count + (r.count === 1 ? " student." : " students."));
            });
          })),
        h("div", {class: "card"}, h("h2", {}, "Progress"),
          out.students.length ? out.students.map(studentBlock) : h("p", {class: "muted"}, "No students yet.")));
      if (note) say(note, true);
    });
  }
  function studentBlock(s) {
    var done = s.tests.filter(function (t) { return t.done; });
    return h("div", {class: "row"}, h("details", {},
      h("summary", {}, s.name + (s.active ? "" : " (access off)")),
      h("div", {class: "muted"}, s.email + " · " + done.length + (done.length === 1 ? " test submitted, " : " tests submitted, ") + (s.tests.length - done.length) + " open"),
      topicRows(s.topics), s.tests.slice(0, 10).map(testRow)),
      h("button", {class: "plain", onclick: function (e) {
        run(e.target, function () {
          return call("teacherSetActive", {email: s.email, active: !s.active}).then(function () { return teacherView(); });
        });
      }}, s.active ? "Remove access" : "Restore access"));
  }

  // ---------- start ----------
  if (!API) {
    show(h("div", {class: "card narrow"}, h("h1", {}, "Student login opens soon"),
      h("p", {}, "The portal is being set up."), h("p", {}, h("a", {href: "index.html"}, "Back to the website"))));
  } else if (token()) {
    show(h("p", {class: "muted"}, "Loading…"));
    run(null, loadHome);
  } else {
    loginView();
  }
})();
