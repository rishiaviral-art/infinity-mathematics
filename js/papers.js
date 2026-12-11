/* ============================================================
   Infinity Mathematics — Sample Papers catalogue
   To add a paper: drop the PDF under /papers/... and fill in
   `qp` (question paper) and, optionally, `ms` (mark scheme).
   Leave them empty ("") to show a "Coming soon" card.
   ============================================================ */

const CATALOG = [
  {
    id: "igcse-0580",
    course: "IGCSE Mathematics",
    code: "Cambridge 0580 · Extended",
    papers: [
      {
        name: "Paper 2 — Short Answer",
        note: "Core techniques, worked quickly.",
        sample: [
          { title: "Infinity Set A", topics: "Number · Algebra · Mensuration · Trigonometry", marks: 70, qp: "", ms: "" },
          { title: "Infinity Set B", topics: "Ratio · Graphs · Vectors · Probability", marks: 70, qp: "", ms: "" }
        ],
        bonus: [
          { title: "Advanced Set A", topics: "Differentiation · Functions · Vector section formula", marks: 70, qp: "", ms: "" }
        ]
      },
      {
        name: "Paper 4 — Structured",
        note: "Longer, multi-part questions.",
        sample: [
          { title: "Infinity Set A", topics: "Algebra · Mensuration · Statistics · Trigonometry", marks: 130, qp: "", ms: "" },
          { title: "Infinity Set B", topics: "Functions · Transformations · Probability · Vectors", marks: 130, qp: "", ms: "" }
        ],
        bonus: [
          { title: "Advanced Set A", topics: "Calculus in context · Harder vectors · Modelling", marks: 130, qp: "", ms: "" }
        ]
      }
    ]
  },
  {
    id: "alevel-9709",
    course: "A-Level Mathematics",
    code: "Cambridge 9709",
    papers: [
      {
        name: "Paper 1 — Pure Mathematics 1",
        note: "Quadratics, functions, circular measure, calculus.",
        sample: [
          { title: "Infinity Set A", topics: "Quadratics · Coordinate geometry · Differentiation · Integration", marks: 75, qp: "", ms: "" }
        ],
        bonus: [
          { title: "Advanced Set A", topics: "Composite functions · Harder calculus applications", marks: 75, qp: "", ms: "" }
        ]
      },
      {
        name: "Paper 3 — Pure Mathematics 3",
        note: "Algebra, trigonometry, differential equations, vectors.",
        sample: [
          { title: "Infinity Set A", topics: "Logarithms · Trig identities · Integration by parts · Vectors", marks: 75, qp: "", ms: "" }
        ],
        bonus: []
      }
    ]
  },
  {
    id: "ib",
    course: "IB Diploma Mathematics",
    code: "Analysis & Approaches · Applications & Interpretation",
    papers: [
      {
        name: "AA / AI — SL & HL",
        note: "Topic-mixed practice across both routes.",
        sample: [],
        bonus: []
      }
    ]
  }
];

/* ---------- rendering ---------- */

function cardHTML(item, advanced) {
  const live = item.qp && item.qp.length > 0;
  const chip = item.marks ? `<span class="marks-chip">${item.marks} marks</span>` : "";
  let actions;
  if (live) {
    actions = `<div class="card-actions">
        <a class="dl-btn" href="${item.qp}" download>Download</a>
        ${item.ms ? `<a class="ms-btn" href="${item.ms}" download>Mark scheme</a>` : ""}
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
    const panels = course.papers.map(p => `
      <div class="paper-panel">
        <div class="paper-head">
          <h3>${p.name}</h3>
          ${p.note ? `<span class="paper-note">${p.note}</span>` : ""}
        </div>
        ${laneHTML("Free mixed sets", p.sample, false)}
        ${laneHTML("Bonus · Advanced", p.bonus, true)}
      </div>`).join("");
    return `<section class="course-block fade-in" id="${course.id}">
        <div class="course-head">
          <h2>${course.course}</h2>
          <span class="course-code">${course.code}</span>
        </div>
        ${panels}
      </section>`;
  }).join("");

  // reveal-on-scroll
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".course-block").forEach(el => obs.observe(el));
}

document.addEventListener("DOMContentLoaded", renderCatalogue);
