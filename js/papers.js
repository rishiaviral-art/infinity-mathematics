/* ============================================================
   Infinity Mathematics — Sample Papers catalogue
   ------------------------------------------------------------
   Course tabs across the top (0580, 0606, 0607, 9709 AS,
   9709 A2, IB). Click a tab and that course's papers open below.
   To publish a paper: drop the PDF under /papers/<code>/ and fill
   in `qp` (question paper) and, optionally, `ms` (mark scheme).
   Leave them "" for a "Coming soon" card.
   ============================================================ */

const CATALOG = [
  {
    id: "igcse-0580",
    course: "IGCSE Mathematics",
    code: "Cambridge 0580 · Extended",
    tab: { code: "0580", name: "IGCSE Maths" },
    papers: [
      {
        name: "Paper 2",
        meta: "Non-calculator · 2 hours · 100 marks",
        note: "Full-length, exam-matched.",
        sample: [
          {
            title: "Infinity Set A",
            topics: "Number · Angles & circle theorems · Mensuration · Sets & probability · Sequences · Vectors · Coordinate geometry · Transformations · Indices · Functions",
            marks: 100,
            qp: "papers/0580/Infinity_Set_A__0580_Paper2__QP.pdf",
            ms: "papers/0580/Infinity_Set_A__0580_Paper2__Mark_Scheme.pdf"
          }
        ],
        bonus: [
          {
            title: "Advanced Set A",
            topics: "Indices & surds · Sequences · Variation · Differentiation · Vectors · Functions · Probability",
            marks: 100,
            qp: "papers/0580/Infinity_Advanced__0580_Bonus_Paper2__QP.pdf",
            ms: "papers/0580/Infinity_Advanced__0580_Bonus_Paper2__Mark_Scheme.pdf"
          },
          {
            title: "Advanced Set B",
            topics: "Standard form & surds · Indices · Expanding & factorising · Index equations · Percentages · Ratio · Rearranging · Simultaneous equations · Inequalities · Sequences · Proportion · Bounds · Algebraic fractions · Similar shapes · Mensuration · Differentiation · Probability · Vectors · Functions",
            marks: 100,
            qp: "papers/0580/Infinity_Advanced__0580_Bonus_Paper2__Set_B__QP.pdf",
            ms: "papers/0580/Infinity_Advanced__0580_Bonus_Paper2__Set_B__Mark_Scheme.pdf"
          }
        ]
      },
      {
        name: "Paper 4",
        meta: "Calculator · 2 hours · 100 marks",
        note: "Longer, multi-part questions.",
        sample: [
          {
            title: "Infinity Set A",
            topics: "Percentages · Trigonometry · Vectors · Circle theorems · Sequences · Speed–time graphs · Differentiation · Probability · Coordinate geometry & transformations · Functions · Mensuration",
            marks: 100,
            qp: "papers/0580/Infinity_Set_A__0580_Paper4__QP.pdf",
            ms: "papers/0580/Infinity_Set_A__0580_Paper4__Mark_Scheme.pdf"
          },
          {
            title: "Infinity Set B",
            topics: "Number · Circle theorems · Mensuration & 3-D · Speed–time graphs · Algebra & quadratics · Trigonometry · Vectors · Probability · Functions & differentiation · Transformations · Sequences",
            marks: 100,
            qp: "papers/0580/Infinity_Set_B__0580_Paper4__QP.pdf",
            ms: "papers/0580/Infinity_Set_B__0580_Paper4__Mark_Scheme.pdf"
          }
        ],
        bonus: [
          {
            title: "Advanced Set A",
            topics: "Finance · Mensuration · Algebra & quadratics · Trigonometry · Kinematics · Probability · Sequences · Functions · Differentiation · Coordinate geometry · Statistics",
            marks: 100,
            qp: "papers/0580/Infinity_Advanced__0580_Bonus_Paper4__QP.pdf",
            ms: "papers/0580/Infinity_Advanced__0580_Bonus_Paper4__Mark_Scheme.pdf"
          },
          {
            title: "Advanced Set B",
            topics: "Finance & growth · Mensuration & density · Algebra & quadratics · Bearings · Kinematics · Probability · Sequences · Functions · Differentiation · Vectors · Statistics",
            marks: 100,
            qp: "papers/0580/Infinity_Advanced__0580_Bonus_Paper4__Set_B__QP.pdf",
            ms: "papers/0580/Infinity_Advanced__0580_Bonus_Paper4__Set_B__Mark_Scheme.pdf"
          }
        ]
      }
    ],
    resources: [
      { title: "Formula Sheet — Paper 2", desc: "Non-calculator essentials: the formulae and results you're expected to recall for 0580 Paper 2.", href: "papers/0580/Infinity_0580_Formula_Sheet_Paper2.pdf" },
      { title: "Formula Sheet — Paper 4", desc: "Calculator-paper reference: key formulae, rules and techniques for 0580 Paper 4.", href: "papers/0580/Infinity_0580_Formula_Sheet_Paper4.pdf" },
      { title: "Topic Recap — every topic", desc: "Quick things to remember across all Extended topics, on one printable sheet.", href: "papers/0580/Infinity_0580_Topic_Recap.pdf" }
    ],
    topicSheets: [
      { title: "Trigonometry", topics: "Angle of elevation · Trig equations · 3-D trigonometry · Sine & cosine rules · Right-angled trig", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Trigonometry__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Trigonometry__Mark_Scheme.pdf" },
      { title: "Circle theorems", topics: "Cyclic quadrilaterals · Angle at the centre · Alternate segment · Tangent properties · Tangent-parallel proofs", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Circle_theorems__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Circle_theorems__Mark_Scheme.pdf" },
      { title: "Sequences", topics: "Linear & quadratic nth term · Cubic & geometric · Term-to-term rules · Completing tables · Sum of n terms", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Sequences__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Sequences__Mark_Scheme.pdf" },
      { title: "Vectors", topics: "Column vectors · Magnitude · Position vectors · Vector geometry & ratios · Collinearity proofs", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Vectors__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Vectors__Mark_Scheme.pdf" },
      { title: "Functions", topics: "Evaluating f(x) · Composite fg(x) · Inverse functions · Solving f(x) = k · Exponential functions", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Functions__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Functions__Mark_Scheme.pdf" },
      { title: "Quadratics & algebra", topics: "Completing the square · Quadratic formula · Forming equations · Factorising · Algebraic fractions · Differentiating a quadratic", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Quadratics_and_algebra__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Quadratics_and_algebra__Mark_Scheme.pdf" },
      { title: "Probability", topics: "Combined & complementary events · With / without replacement · Expected frequency · Venn & set notation · Three-set problems", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Probability__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Probability__Mark_Scheme.pdf" },
      { title: "Transformations", topics: "Describing single transformations · Reflections · Rotations · Translations · Enlargements (negative & fractional) · Combined transformations · Area scale factor", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Transformations__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Transformations__Mark_Scheme.pdf" },
      { title: "Percentages", topics: "Reverse percentages · Percentage change · Profit & loss · Compound interest · Exponential growth & decay · Repeated percentage change", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Percentages__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Percentages__Mark_Scheme.pdf" },
      { title: "Ratio & proportion", topics: "Simplifying ratios · Sharing in a ratio · Direct & inverse proportion · Proportion with powers & roots · Rates & best value · Ratio with percentages", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Ratio_and_proportion__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Ratio_and_proportion__Mark_Scheme.pdf" },
      { title: "Straight-line graphs", topics: "Gradient & length · Midpoint · Equation of a line · Parallel & perpendicular lines · Perpendicular bisector · Intercepts · Coordinate geometry", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Straight-line_graphs__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Straight-line_graphs__Mark_Scheme.pdf" },
      { title: "Differentiation", topics: "Differentiating polynomials · Gradient of a tangent · Stationary points · Nature of turning points (max/min) · Finding points with a given gradient", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Differentiation__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Differentiation__Mark_Scheme.pdf" },
      { title: "Interest & financial maths", topics: "Simple interest · Compound interest · Finding the rate (reverse) · Exponential growth & decay · Depreciation", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Interest_and_financial_maths__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Interest_and_financial_maths__Mark_Scheme.pdf" },
      { title: "Travel graphs", topics: "Speed–time & distance–time graphs · Acceleration from the gradient · Distance as area · Average speed · Completing a graph", marks: 45, qp: "papers/0580/Infinity_Topic__0580__Travel_graphs__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Travel_graphs__Mark_Scheme.pdf" },
      { title: "Indices, standard form & bounds", topics: "Laws of indices · Negative & fractional indices · Index equations · Standard form · Upper & lower bounds · Rounding & recurring decimals", marks: 46, qp: "papers/0580/Infinity_Topic__0580__Indices_standard_form_and_bounds__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Indices_standard_form_and_bounds__Mark_Scheme.pdf" }
    ]
  },
  {
    id: "igcse-0606",
    course: "IGCSE Additional Mathematics",
    code: "Cambridge 0606",
    tab: { code: "0606", name: "Add Maths" },
    papers: [
      {
        name: "Paper 1",
        meta: "Non-calculator · 2 hours · 80 marks",
        note: "Functions, calculus, trigonometry.",
        sample: [{ title: "Infinity Set A", topics: "Functions · Quadratics · Calculus · Trig", marks: 80, qp: "", ms: "" }],
        bonus: []
      },
      {
        name: "Paper 2",
        meta: "Calculator · 2 hours · 80 marks",
        note: "Structured problem solving.",
        sample: [{ title: "Infinity Set A", topics: "Logarithms · Binomial · Differentiation · Integration", marks: 80, qp: "", ms: "" }],
        bonus: []
      }
    ]
  },
  {
    id: "igcse-0607",
    course: "IGCSE International Mathematics",
    code: "Cambridge 0607 · Extended",
    tab: { code: "0607", name: "Intl Maths" },
    papers: [
      {
        name: "Paper 4",
        meta: "Calculator · 1 hour 30 min · 75 marks",
        note: "Extended structured questions.",
        sample: [{ title: "Infinity Set A", topics: "Number · Algebra · Geometry · Statistics · Trigonometry", marks: 75, qp: "", ms: "" }],
        bonus: []
      }
    ]
  },
  {
    id: "alevel-9709-as",
    course: "A-Level Mathematics — AS",
    code: "Cambridge 9709 · AS Level",
    tab: { code: "9709 AS", name: "AS Level" },
    papers: [
      {
        name: "Paper 1 — Pure Mathematics 1",
        meta: "Calculator · 1 h 50 min · 75 marks",
        note: "Quadratics, functions, circular measure, calculus.",
        sample: [{ title: "Infinity Set A", topics: "Quadratics · Coordinate geometry · Differentiation · Integration", marks: 75, qp: "", ms: "" }],
        bonus: []
      },
      {
        name: "Paper 5 — Probability & Statistics 1",
        meta: "Calculator · 1 h 15 min · 50 marks",
        note: "Representation, permutations, probability, distributions.",
        sample: [{ title: "Infinity Set A", topics: "Data · Permutations & combinations · Probability · Normal distribution", marks: 50, qp: "", ms: "" }],
        bonus: []
      }
    ]
  },
  {
    id: "alevel-9709-a2",
    course: "A-Level Mathematics — A2",
    code: "Cambridge 9709 · A Level",
    tab: { code: "9709 A2", name: "A Level" },
    papers: [
      {
        name: "Paper 3 — Pure Mathematics 3",
        meta: "Calculator · 1 h 50 min · 75 marks",
        note: "Algebra, trigonometry, differential equations, vectors.",
        sample: [{ title: "Infinity Set A", topics: "Logarithms · Trig identities · Integration by parts · Vectors", marks: 75, qp: "", ms: "" }],
        bonus: []
      },
      {
        name: "Paper 4 — Mechanics",
        meta: "Calculator · 1 h 15 min · 50 marks",
        note: "Forces, kinematics, momentum, energy.",
        sample: [{ title: "Infinity Set A", topics: "Forces · Kinematics · Newton's laws · Work & energy", marks: 50, qp: "", ms: "" }],
        bonus: []
      },
      {
        name: "Paper 6 — Probability & Statistics 2",
        meta: "Calculator · 1 h 15 min · 50 marks",
        note: "Poisson, sampling, hypothesis testing.",
        sample: [{ title: "Infinity Set A", topics: "Poisson · Sampling · Hypothesis testing · Continuous random variables", marks: 50, qp: "", ms: "" }],
        bonus: []
      }
    ]
  },
  {
    id: "ib",
    course: "IB Diploma Mathematics",
    code: "Analysis & Approaches · Applications & Interpretation",
    tab: { code: "IB", name: "Diploma" },
    phase: "Phase 2",
    papers: [
      {
        name: "AA / AI — SL & HL",
        meta: "Topic-mixed practice across both routes.",
        note: "Coming in the next phase.",
        sample: [],
        bonus: []
      }
    ]
  }
];

/* ---------- helpers ---------- */

function isLive(item) { return item.qp && item.qp.length > 0; }

function courseLiveCount(course) {
  let n = 0;
  course.papers.forEach(p => {
    (p.sample || []).forEach(i => { if (isLive(i)) n++; });
    (p.bonus || []).forEach(i => { if (isLive(i)) n++; });
  });
  return n;
}

/* ---------- rendering ---------- */

function cardHTML(item, advanced) {
  const live = isLive(item);
  const chip = item.marks ? `<span class="marks-chip">${item.marks} marks</span>` : "";
  let actions;
  if (live) {
    actions = `<div class="card-actions">
        <a class="dl-btn" href="${item.qp}" target="_blank" rel="noopener" download>Download</a>
        ${item.ms ? `<a class="ms-btn" href="${item.ms}" target="_blank" rel="noopener" download>Mark scheme</a>` : ""}
      </div>`;
  } else {
    actions = `<div class="card-actions"><span class="soon">Coming soon</span></div>`;
  }
  return `<div class="paper-card${advanced ? " advanced" : ""}${live ? "" : " is-soon"}">
      <div class="card-top">
        <h4>${item.title}</h4>
        ${chip}
      </div>
      <p class="card-topics">${item.topics || ""}</p>
      ${actions}
    </div>`;
}

function laneHTML(label, items, advanced) {
  if (!items || items.length === 0) {
    return `<div class="set-lane">
        <div class="lane-label${advanced ? " adv" : ""}">${label}</div>
        <p class="lane-empty">New sets are being added — check back soon.</p>
      </div>`;
  }
  const cards = items.map(i => cardHTML(i, advanced)).join("");
  return `<div class="set-lane">
      <div class="lane-label${advanced ? " adv" : ""}">${label}</div>
      <div class="card-grid">${cards}</div>
    </div>`;
}

function resourcesHTML(resources) {
  if (!resources || resources.length === 0) return "";
  const cards = resources.map(r => `
      <div class="paper-card resource-card">
        <div class="card-top"><h4>${r.title}</h4></div>
        <p class="card-topics">${r.desc || ""}</p>
        <div class="card-actions">
          <a class="dl-btn" href="${r.href}" target="_blank" rel="noopener" download>Download</a>
        </div>
      </div>`).join("");
  return `<div class="paper-panel resources-panel">
      <div class="paper-head">
        <h3>Revision resources</h3>
        <span class="paper-note">Free quick-reference sheets to study alongside the papers.</span>
      </div>
      <div class="set-lane">
        <div class="card-grid">${cards}</div>
      </div>
    </div>`;
}

function topicSheetsHTML(sheets) {
  if (!sheets || sheets.length === 0) return "";
  const cards = sheets.map(s => {
    const chip = s.marks ? `<span class="marks-chip">${s.marks} marks</span>` : "";
    return `
      <div class="paper-card topic-card">
        <div class="card-top"><h4>${s.title}</h4>${chip}</div>
        <p class="card-topics">${s.topics || ""}</p>
        <div class="card-actions">
          <a class="dl-btn" href="${s.qp}" target="_blank" rel="noopener" download>Download</a>
          ${s.ms ? `<a class="ms-btn" href="${s.ms}" target="_blank" rel="noopener" download>Mark scheme</a>` : ""}
        </div>
      </div>`;
  }).join("");
  return `<div class="paper-panel topic-sheets-panel">
      <div class="paper-head">
        <h3>Topic revision sheets</h3>
        <span class="paper-meta">Calculator · 45–50 marks each</span>
        <span class="paper-note">Genuine Cambridge Paper 4 questions (2017 onwards), one focused sheet per topic, each with a full mark scheme.</span>
      </div>
      <div class="set-lane">
        <div class="card-grid">${cards}</div>
      </div>
    </div>`;
}

function panelHTML(course) {
  const liveCount = courseLiveCount(course);
  const status = course.phase
    ? `<span class="panel-status phase">${course.phase}</span>`
    : liveCount > 0
      ? `<span class="panel-status ready">${liveCount} paper${liveCount > 1 ? "s" : ""} ready to download</span>`
      : `<span class="panel-status">New sets coming soon</span>`;

  const panels = course.papers.map(p => `
    <div class="paper-panel">
      <div class="paper-head">
        <h3>${p.name}</h3>
        ${p.meta ? `<span class="paper-meta">${p.meta}</span>` : ""}
        ${p.note ? `<span class="paper-note">${p.note}</span>` : ""}
      </div>
      ${laneHTML("Free mixed sets", p.sample, false)}
      ${laneHTML("Bonus · Advanced", p.bonus, true)}
    </div>`).join("");

  return `<div class="course-panel" id="${course.id}-panel" role="tabpanel" aria-labelledby="${course.id}-tab">
      <div class="panel-head">
        <h2>${course.course}</h2>
        <span class="course-code">${course.code}</span>
        ${status}
      </div>
      ${panels}
      ${topicSheetsHTML(course.topicSheets)}
      ${resourcesHTML(course.resources)}
    </div>`;
}

function renderCatalogue() {
  const root = document.getElementById("catalogue");
  if (!root) return;

  // default: first course that has live papers (else the first course)
  let activeIdx = CATALOG.findIndex(c => courseLiveCount(c) > 0);
  if (activeIdx < 0) activeIdx = 0;

  const tabs = CATALOG.map((course, i) => {
    const liveCount = courseLiveCount(course);
    const dot = liveCount > 0 ? `<span class="tab-dot" aria-hidden="true"></span>` : "";
    return `<button class="course-tab${i === activeIdx ? " active" : ""}" type="button"
        role="tab" id="${course.id}-tab" data-target="${course.id}-panel"
        aria-selected="${i === activeIdx ? "true" : "false"}" aria-controls="${course.id}-panel">
        <span class="tab-code">${course.tab.code}</span>
        <span class="tab-name">${course.tab.name}</span>
        ${dot}
      </button>`;
  }).join("");

  const panels = CATALOG.map((course, i) =>
    panelHTML(course).replace('class="course-panel"',
      `class="course-panel${i === activeIdx ? " active" : ""}"`)
  ).join("");

  root.innerHTML = `
    <div class="course-tabs" role="tablist" aria-label="Choose a course">${tabs}</div>
    <div class="course-stage">${panels}</div>`;

  const tabEls = root.querySelectorAll(".course-tab");
  const panelEls = root.querySelectorAll(".course-panel");

  function activate(targetId) {
    tabEls.forEach(t => {
      const on = t.dataset.target === targetId;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    panelEls.forEach(p => p.classList.toggle("active", p.id === targetId));
  }

  tabEls.forEach(t => {
    t.addEventListener("click", () => activate(t.dataset.target));
    // arrow-key navigation across the tab row
    t.addEventListener("keydown", (e) => {
      const list = Array.from(tabEls);
      const idx = list.indexOf(t);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const next = e.key === "ArrowRight" ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
        list[next].focus();
        activate(list[next].dataset.target);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", renderCatalogue);
