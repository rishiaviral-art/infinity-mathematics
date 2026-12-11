/* ============================================================
   Infinity Mathematics — Sample Papers catalogue
   ------------------------------------------------------------
   Course-wise, click-to-open. To publish a paper: drop the PDF
   under /papers/<code>/ and fill in `qp` (question paper) and,
   optionally, `ms` (mark scheme). Leave them "" for a
   "Coming soon" card. A course auto-opens when it has any live
   paper.
   ============================================================ */

const CATALOG = [
  {
    id: "igcse-0580",
    course: "IGCSE Mathematics",
    code: "Cambridge 0580 · Extended",
    papers: [
      {
        name: "Paper 2",
        meta: "Non-calculator · 2 hours · 100 marks",
        note: "Full-length, exam-matched.",
        sample: [
          {
            title: "Infinity Set A",
            topics: "Number · Algebra · Mensuration · Geometry · Trigonometry · Vectors · Probability · Functions",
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
          }
        ]
      },
      {
        name: "Paper 4",
        meta: "Calculator · 2 hours · 100 marks",
        note: "Longer, multi-part questions.",
        sample: [
          { title: "Infinity Set A", topics: "Algebra · Mensuration · Statistics · Trigonometry", marks: 100, qp: "", ms: "" }
        ],
        bonus: [
          { title: "Advanced Set A", topics: "Calculus in context · Harder vectors · Modelling", marks: 100, qp: "", ms: "" }
        ]
      }
    ]
  },
  {
    id: "igcse-0606",
    course: "IGCSE Additional Mathematics",
    code: "Cambridge 0606",
    papers: [
      {
        name: "Paper 1",
        meta: "Calculator · 2 hours · 80 marks",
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
    papers: [
      {
        name: "Paper 4",
        meta: "Calculator · 2 hours 15 min · 120 marks",
        note: "Extended structured questions.",
        sample: [{ title: "Infinity Set A", topics: "Number · Algebra · Geometry · Statistics · Trigonometry", marks: 120, qp: "", ms: "" }],
        bonus: []
      }
    ]
  },
  {
    id: "alevel-9709-as",
    course: "A-Level Mathematics — AS",
    code: "Cambridge 9709 · AS Level",
    papers: [
      {
        name: "Paper 1 — Pure Mathematics 1",
        meta: "No calculator restriction · 1 h 50 min · 75 marks",
        note: "Quadratics, functions, circular measure, calculus.",
        sample: [{ title: "Infinity Set A", topics: "Quadratics · Coordinate geometry · Differentiation · Integration", marks: 75, qp: "", ms: "" }],
        bonus: []
      },
      {
        name: "Paper 5 — Probability & Statistics 1",
        meta: "1 h 15 min · 50 marks",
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
    papers: [
      {
        name: "Paper 3 — Pure Mathematics 3",
        meta: "1 h 50 min · 75 marks",
        note: "Algebra, trigonometry, differential equations, vectors.",
        sample: [{ title: "Infinity Set A", topics: "Logarithms · Trig identities · Integration by parts · Vectors", marks: 75, qp: "", ms: "" }],
        bonus: []
      },
      {
        name: "Paper 4 — Mechanics",
        meta: "1 h 15 min · 50 marks",
        note: "Forces, kinematics, momentum, energy.",
        sample: [{ title: "Infinity Set A", topics: "Forces · Kinematics · Newton's laws · Work & energy", marks: 50, qp: "", ms: "" }],
        bonus: []
      },
      {
        name: "Paper 6 — Probability & Statistics 2",
        meta: "1 h 15 min · 50 marks",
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

function renderCatalogue() {
  const root = document.getElementById("catalogue");
  if (!root) return;

  root.innerHTML = CATALOG.map(course => {
    const liveCount = courseLiveCount(course);
    const open = liveCount > 0;
    const badge = course.phase
      ? `<span class="avail-badge phase">${course.phase}</span>`
      : liveCount > 0
        ? `<span class="avail-badge ready">${liveCount} paper${liveCount > 1 ? "s" : ""} ready</span>`
        : `<span class="avail-badge">Coming soon</span>`;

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

    return `<section class="course-block${open ? " open" : ""}" id="${course.id}">
        <button class="course-head" type="button" aria-expanded="${open ? "true" : "false"}" aria-controls="${course.id}-body">
          <span class="course-head-main">
            <span class="course-title">${course.course}</span>
            <span class="course-code">${course.code}</span>
          </span>
          <span class="course-head-side">
            ${badge}
            <span class="chevron" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </span>
          </span>
        </button>
        <div class="course-body" id="${course.id}-body">
          <div class="course-body-inner">${panels}</div>
        </div>
      </section>`;
  }).join("");

  // accordion toggle
  root.querySelectorAll(".course-head").forEach(btn => {
    btn.addEventListener("click", () => {
      const block = btn.closest(".course-block");
      const isOpen = block.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", renderCatalogue);
