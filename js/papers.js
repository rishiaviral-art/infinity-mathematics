/* ============================================================
   Infinity Mathematics — Sample Papers catalogue
   ------------------------------------------------------------
   Two levels of choice:
     1. Exam board boxes: Cambridge and IB (BOARDS below).
     2. Course chips for the open board (each course's `board`).
   An open course shows, top to bottom:
     formula booklets  →  topic-wise sets, then chapter-wise and
     non-calculator sets where the course has them  →  its Infinity
     sets, papers side by side (any further papers below them)  →
     a separate "Going the extra mile" banner for bonus (advanced) sets.
   To publish a paper: drop the PDF under /papers/<code>/ and fill
   in `qp` (question paper) and, optionally, `ms` (mark scheme).
   Leave them "" for a "Coming soon" card. A booklet with no
   `href` also shows as "Coming soon".
   ============================================================ */

const BOARDS = [
  { id: "cambridge", name: "Cambridge", sub: "IGCSE · AS & A Level" },
  { id: "ib", name: "IB", sub: "Diploma Programme" }
];

/* Non-calculator sets: a separate panel per course (see noncalcHTML). */
const NONCALC = {
  "igcse-0580": {
    "paper": "Paper 2",
    "sheets": [
      {
        "title": "Algebra and equations",
        "topics": "Expanding and factorising · Algebraic fractions · Changing the subject · Linear, simultaneous and quadratic equations · Inequalities and regions · Sequences and variation · Functions",
        "marks": 50,
        "qp": "papers/0580/Infinity_NonCalc__0580__Algebra_and_equations__QP.pdf",
        "ms": "papers/0580/Infinity_NonCalc__0580__Algebra_and_equations__Mark_Scheme.pdf"
      },
      {
        "title": "Geometry and mensuration",
        "topics": "Angles in polygons and parallel lines · Circle theorems · Bearings and constructions · Similarity · Arcs and sectors in terms of π · Surface area and volume",
        "marks": 50,
        "qp": "papers/0580/Infinity_NonCalc__0580__Geometry_and_mensuration__QP.pdf",
        "ms": "papers/0580/Infinity_NonCalc__0580__Geometry_and_mensuration__Mark_Scheme.pdf"
      },
      {
        "title": "Graphs and coordinate geometry",
        "topics": "Straight lines · Parallel and perpendicular lines · Recognising graphs · Solving equations graphically · Travel graphs · Differentiation and turning points · Sketching curves",
        "marks": 50,
        "qp": "papers/0580/Infinity_NonCalc__0580__Graphs_and_coordinate_geometry__QP.pdf",
        "ms": "papers/0580/Infinity_NonCalc__0580__Graphs_and_coordinate_geometry__Mark_Scheme.pdf"
      },
      {
        "title": "Number",
        "topics": "Fractions and decimals · Primes, HCF and LCM · Indices and standard form · Surds · Bounds · Ratio and percentages",
        "marks": 50,
        "qp": "papers/0580/Infinity_NonCalc__0580__Number__QP.pdf",
        "ms": "papers/0580/Infinity_NonCalc__0580__Number__Mark_Scheme.pdf"
      },
      {
        "title": "Probability and statistics",
        "topics": "Averages from tables · Stem-and-leaf and quartiles · Scatter diagrams · Histograms and cumulative frequency · Venn diagrams and set notation · Tree diagrams and conditional probability",
        "marks": 50,
        "qp": "papers/0580/Infinity_NonCalc__0580__Probability_and_statistics__QP.pdf",
        "ms": "papers/0580/Infinity_NonCalc__0580__Probability_and_statistics__Mark_Scheme.pdf"
      },
      {
        "title": "Trigonometry, transformations and vectors",
        "topics": "Exact trigonometric values · Sine and cosine rules · Area ½ab sin C · Trigonometric graphs · Transformations · Column vectors and vector geometry",
        "marks": 50,
        "qp": "papers/0580/Infinity_NonCalc__0580__Trigonometry_transformations_and_vectors__QP.pdf",
        "ms": "papers/0580/Infinity_NonCalc__0580__Trigonometry_transformations_and_vectors__Mark_Scheme.pdf"
      }
    ]
  },
  "igcse-0606": {
    "paper": "Paper 1",
    "sheets": [
      {
        "title": "Series, permutations and straight-line graphs",
        "topics": "Arithmetic and geometric progressions · Sum to infinity · Permutations · Combinations · Straight-line graphs · Linear form · Areas from coordinates",
        "marks": 50,
        "qp": "papers/0606/Infinity_NonCalc__0606__Series_permutations_and_straight-line_graphs__QP.pdf",
        "ms": "papers/0606/Infinity_NonCalc__0606__Series_permutations_and_straight-line_graphs__Mark_Scheme.pdf",
        "group": "New non-calculator sheets"
      },
      {
        "title": "Trigonometry and circular measure",
        "topics": "Exact values · Identities · Trigonometric equations · Graphs of a sin bx + c · Arcs and sectors · Segments",
        "marks": 50,
        "qp": "papers/0606/Infinity_NonCalc__0606__Trigonometry_and_circular_measure__QP.pdf",
        "ms": "papers/0606/Infinity_NonCalc__0606__Trigonometry_and_circular_measure__Mark_Scheme.pdf",
        "group": "New non-calculator sheets"
      },
      {
        "title": "Vectors and kinematics",
        "topics": "Magnitude and unit vectors · Position vectors and ratios · Vector geometry · Relative position · Kinematics with calculus",
        "marks": 50,
        "qp": "papers/0606/Infinity_NonCalc__0606__Vectors_and_kinematics__QP.pdf",
        "ms": "papers/0606/Infinity_NonCalc__0606__Vectors_and_kinematics__Mark_Scheme.pdf",
        "group": "New non-calculator sheets"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Binomial expansion",
        "topics": "Expanding (a + b)^n · General term · Coefficient of a power · Term independent of x · Products of expansions · Unknown n or constant",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Binomial_expansion__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Binomial_expansion__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Coordinate geometry of the circle",
        "topics": "Equation of a circle · Centre and radius · Tangents · Line meets circle · Chords · Two circles",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Coordinate_geometry_of_the_circle__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Coordinate_geometry_of_the_circle__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Differentiation",
        "topics": "Standard derivatives · Chain, product and quotient rules · Tangents and normals · Stationary points · Rates of change · Small increments · Maxima and minima",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Differentiation__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Differentiation__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Equations, inequalities and graphs",
        "topics": "Modulus equations · Modulus inequalities · Substitution to a quadratic · Cubic graphs and their moduli · Cubic inequalities · Simultaneous equations",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Equations_inequalities_and_graphs__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Equations_inequalities_and_graphs__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Functions",
        "topics": "Domain and range · Composite functions · Inverse functions · Modulus graphs · Restricted domains · Reflection in y = x",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Functions__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Functions__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Integration",
        "topics": "Indefinite integrals · Finding a curve from its gradient · Differentiate then integrate · Definite integrals · Area under a curve · Area between a curve and a line",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Integration__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Integration__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Logarithms and exponentials",
        "topics": "Laws of logarithms · Change of base · Exponential equations · Logarithmic equations · Graphs of exponential and logarithmic functions",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Logarithms_and_exponentials__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Logarithms_and_exponentials__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Polynomials",
        "topics": "Remainder theorem · Factor theorem · Unknown coefficients · Algebraic division · Factorising cubics · Solving cubic equations",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Polynomials__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Polynomials__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Quadratic functions",
        "topics": "Completing the square · Maximum and minimum · Sketching and range · Discriminant · Line and curve · Quadratic inequalities",
        "marks": 50,
        "qp": "papers/0606/Infinity_Topic__0606__Quadratic_functions__QP.pdf",
        "ms": "papers/0606/Infinity_Topic__0606__Quadratic_functions__Mark_Scheme.pdf"
      }
    ]
  },
  "igcse-0607": {
    "paper": "Paper 2",
    "sheets": [
      {
        "title": "Mensuration and trigonometry",
        "topics": "Arcs, sectors and segments · Areas and volumes in terms of π · Similar shapes · Exact trigonometric values · Sine and cosine rules · Trigonometric graphs and equations",
        "marks": 50,
        "qp": "papers/0607/Infinity_NonCalc__0607__Mensuration_and_trigonometry__QP.pdf",
        "ms": "papers/0607/Infinity_NonCalc__0607__Mensuration_and_trigonometry__Mark_Scheme.pdf",
        "group": "New non-calculator sheets"
      },
      {
        "title": "Percentages, proportion and variation",
        "topics": "Percentages and reverse percentages · Ratio and scales · Rates and travel graphs · Simple and compound interest · Direct and inverse variation · Exponential growth and decay",
        "marks": 50,
        "qp": "papers/0607/Infinity_NonCalc__0607__Percentages_proportion_and_variation__QP.pdf",
        "ms": "papers/0607/Infinity_NonCalc__0607__Percentages_proportion_and_variation__Mark_Scheme.pdf",
        "group": "New non-calculator sheets"
      },
      {
        "title": "Statistics",
        "topics": "Averages and range · Grouped data and frequency polygons · Stem-and-leaf and box plots · Histograms · Cumulative frequency · Scatter diagrams and correlation",
        "marks": 50,
        "qp": "papers/0607/Infinity_NonCalc__0607__Statistics__QP.pdf",
        "ms": "papers/0607/Infinity_NonCalc__0607__Statistics__Mark_Scheme.pdf",
        "group": "New non-calculator sheets"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Algebraic manipulation",
        "topics": "Expanding brackets · Factorising · Cubics with a given factor · Algebraic fractions · Indices · Changing the subject",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Algebraic_manipulation__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Algebraic_manipulation__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Circle theorems",
        "topics": "Angle in a semicircle · Angle at the centre · Angles in the same segment · Cyclic quadrilaterals · Tangents and radii · Chords and the centre · Alternate segment theorem · Similar triangles in circles",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Circle_theorems__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Circle_theorems__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Coordinate geometry",
        "topics": "Length and midpoint · Gradient · Equations of lines · Parallel and perpendicular lines · Perpendicular bisectors · Areas from coordinates",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Coordinate_geometry__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Coordinate_geometry__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Equations and inequalities",
        "topics": "Linear and fractional equations · Simultaneous equations · Quadratic equations · Forming equations · Linear and quadratic inequalities · Regions",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Equations_and_inequalities__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Equations_and_inequalities__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Functions",
        "topics": "Function notation · Domain and range · Composite functions · Inverse functions · Quadratic functions · Logarithms",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Functions__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Functions__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Geometry",
        "topics": "Angle facts · Polygons · Symmetry · Congruence · Similarity and scale factors · Circle theorems",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Geometry__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Geometry__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Indices",
        "topics": "Zero, negative and fractional indices · Rules of indices · Exponential equations · Indices in algebra and mensuration · Exponential graphs and decay · Simultaneous index equations",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Indices__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Indices__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Number",
        "topics": "Types of number · Primes, HCF and LCM · Recurring decimals · Indices · Standard form · Bounds · Surds",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Number__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Number__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Probability and sets",
        "topics": "Set notation · Venn diagrams · Relative and expected frequency · Sample spaces · Tree diagrams · Mutually exclusive and independent events",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Probability_and_sets__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Probability_and_sets__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Sequences",
        "topics": "Term-to-term rules · Linear nth term · Patterns from diagrams · Quadratic sequences · Cubic sequences · Exponential sequences",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Sequences__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Sequences__Mark_Scheme.pdf"
      },
      {
        "group": "Topic sheets (no calculator)",
        "title": "Transformations and vectors",
        "topics": "Reflections and rotations · Enlargement · Translation · Combined and inverse transformations · Column vectors and magnitude · Vector geometry",
        "marks": 50,
        "qp": "papers/0607/Infinity_Topic__0607__Transformations_and_vectors__QP.pdf",
        "ms": "papers/0607/Infinity_Topic__0607__Transformations_and_vectors__Mark_Scheme.pdf"
      }
    ]
  },
  "ib-aa-sl": {
    "paper": "Paper 1",
    "sheets": [
      {
        "title": "Calculus",
        "topics": "Chain, product and quotient rules · Tangents and normals · Stationary points · Integration by inspection · Areas · Kinematics",
        "marks": 50,
        "qp": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Calculus__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Calculus__Mark_Scheme.pdf"
      },
      {
        "title": "Functions",
        "topics": "Domain and range · Composite and inverse functions · Quadratics and the discriminant · Rational functions and asymptotes · Transformations · Exponential and logarithmic graphs",
        "marks": 50,
        "qp": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Functions__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Functions__Mark_Scheme.pdf"
      },
      {
        "title": "Geometry and trigonometry",
        "topics": "3D solids · Sine and cosine rules · Radians, arcs and sectors · Unit circle and exact values · Double angle identities · Trigonometric equations · Circular function graphs",
        "marks": 50,
        "qp": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Geometry_and_trigonometry__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Geometry_and_trigonometry__Mark_Scheme.pdf"
      },
      {
        "title": "Number and algebra",
        "topics": "Arithmetic and geometric sequences · Sigma notation · Exponents and logarithms · Binomial expansion · Proof",
        "marks": 50,
        "qp": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Number_and_algebra__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Number_and_algebra__Mark_Scheme.pdf"
      },
      {
        "title": "Statistics and probability",
        "topics": "Summary statistics · Box plots and cumulative frequency · Venn and tree diagrams · Conditional probability and independence · Discrete random variables · Binomial distribution · Normal distribution",
        "marks": 50,
        "qp": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Statistics_and_probability__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_NonCalc__IB_AA_SL__Statistics_and_probability__Mark_Scheme.pdf"
      }
    ]
  },
  "ib-aa-hl": {
    "paper": "Paper 1",
    "sheets": [
      {
        "title": "Calculus",
        "topics": "First principles and L'Hôpital's rule · Implicit differentiation and related rates · Integration by parts and substitution · Volumes of revolution · Maclaurin series · Differential equations",
        "marks": 50,
        "qp": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Calculus__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Calculus__Mark_Scheme.pdf"
      },
      {
        "title": "Functions",
        "topics": "Composite and inverse functions · Polynomial roots and the factor theorem · Odd functions and transformations · Logarithmic functions · Modulus and reciprocal graphs · Inequalities",
        "marks": 50,
        "qp": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Functions__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Functions__Mark_Scheme.pdf"
      },
      {
        "title": "Geometry and trigonometry",
        "topics": "Sectors and radians · Cosine rule with surds · Double angle and compound angle identities · Reciprocal and inverse trig functions · Trigonometric equations · Vectors: lines and planes",
        "marks": 50,
        "qp": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Geometry_and_trigonometry__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Geometry_and_trigonometry__Mark_Scheme.pdf"
      },
      {
        "title": "Number and algebra",
        "topics": "Sequences and systems of equations · Binomial theorem · Counting principles · Proof by induction and contradiction · Partial fractions and logarithms · Complex numbers and De Moivre's theorem",
        "marks": 50,
        "qp": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Number_and_algebra__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Number_and_algebra__Mark_Scheme.pdf"
      },
      {
        "title": "Statistics and probability",
        "topics": "Venn diagrams and conditional probability · Bayes' theorem · Discrete random variables · Expectation algebra · Binomial distribution · Continuous random variables",
        "marks": 50,
        "qp": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Statistics_and_probability__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_NonCalc__IB_AA_HL__Statistics_and_probability__Mark_Scheme.pdf"
      }
    ]
  }
};

/* IB chapter sheets: 8 to 10 questions each, key facts and notes first */
const IB_CHAPTERS = {
  "ib-aa-hl": [
    {
      "group": "Number and algebra",
      "title": "Sequences and Series",
      "topics": "Arithmetic sequences · Geometric sequences · Sigma notation · Sum to infinity · Recurring decimals · Growth and decay models · Patterns and proof",
      "questions": 8,
      "marks": 66,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Sequences_and_Series__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Sequences_and_Series__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Exponentials and Logarithms",
      "topics": "Laws of logarithms · Change of base · Exponential equations · Exponential models · Logarithmic scales · Graphs of exponential and log functions",
      "questions": 8,
      "marks": 62,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Exponentials_and_Logarithms__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Exponentials_and_Logarithms__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Binomial Theorem",
      "topics": "General term · Coefficients and constant terms · Unknowns in expansions · Binomial coefficients · Fractional and negative powers · Validity and approximations",
      "questions": 9,
      "marks": 61,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Binomial_Theorem__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Binomial_Theorem__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Permutations and Combinations",
      "topics": "Counting principles · Selections · Arrangements in a line · Restrictions and complements · Seating plans · Counting with polynomials",
      "questions": 9,
      "marks": 62,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Permutations_and_Combinations__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Permutations_and_Combinations__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Complex Numbers",
      "topics": "Cartesian and polar forms · Argand diagrams · Products, quotients and powers · De Moivre's theorem · Roots of complex numbers · Polynomial roots · Multiple-angle identities",
      "questions": 9,
      "marks": 64,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Complex_Numbers__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Complex_Numbers__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Mathematical Induction",
      "topics": "Divisibility · Sums of series · nth derivatives · Factorials and binomial coefficients · Inequalities · Trigonometric products · Inverse tangent sums",
      "questions": 8,
      "marks": 71,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Mathematical_Induction__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Mathematical_Induction__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Matrices",
      "topics": "Matrix algebra · Determinants and inverses · Matrix equations · Systems of linear equations · Transformation matrices · Area and invariant points",
      "questions": 9,
      "marks": 70,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Matrices__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Matrices__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Functions and Roots",
      "topics": "Domain and range · Inverse functions · Rational functions and asymptotes · Odd and even functions · Sums and products of roots · Polynomial graphs · Proof by contradiction",
      "questions": 9,
      "marks": 62,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Functions_and_Roots__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Functions_and_Roots__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Quadratics",
      "topics": "The discriminant · Sum and product of roots · Vertex form and sketching · Quadratic inequalities · Lines meeting parabolas · Proof by contradiction · Quadratics with rational functions",
      "questions": 9,
      "marks": 71,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Quadratics__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Quadratics__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Graphs",
      "topics": "Transformations of graphs · Modulus graphs · Reciprocal graphs · Rational functions and asymptotes · Odd and even functions · Graphs from given information · Trigonometric graphs",
      "questions": 8,
      "marks": 70,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Graphs__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Graphs__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Remainder and Factor Theorem",
      "topics": "The remainder theorem · The factor theorem · Repeated factors · Sum and product of roots · Complex roots of polynomials · Polynomial graphs",
      "questions": 8,
      "marks": 59,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Remainder_and_Factor_Theorem__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Remainder_and_Factor_Theorem__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Radian Measure",
      "topics": "Arc length · Sector area · Segments · Major arcs and reflex angles · Cones from sectors · Equations in θ",
      "questions": 9,
      "marks": 54,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Radian_Measure__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Radian_Measure__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Trigonometry",
      "topics": "Trigonometric equations · Reciprocal functions and identities · Compound and double angles · Trigonometric graphs · Sinusoidal models",
      "questions": 9,
      "marks": 62,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Trigonometry__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Trigonometry__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Vectors, Lines and Planes",
      "topics": "Scalar product and angles · Vector product and areas · Equations of lines · Equations of planes · Intersections and distances · Moving objects",
      "questions": 8,
      "marks": 72,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Vectors_Lines_and_Planes__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Vectors_Lines_and_Planes__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Geometry",
      "topics": "3D coordinates and solids · Coordinate geometry · Sine and cosine rules · Ambiguous case · Bearings and elevation · Circles and polygons",
      "questions": 8,
      "marks": 57,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Geometry__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Geometry__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Statistics",
      "topics": "Measures of centre and spread · Box plots and outliers · Grouped data · Linear transformations · Correlation and regression · Normal approximations",
      "questions": 10,
      "marks": 60,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Statistics__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Statistics__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Probability",
      "topics": "Venn diagrams and conditional probability · Tree diagrams · Discrete random variables · Binomial distribution · Normal distribution · Continuous random variables",
      "questions": 9,
      "marks": 70,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Probability__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Probability__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Probability Distributions",
      "topics": "Discrete random variables · Expected value and fair games · Binomial distribution · Normal and inverse normal · Unknown μ and σ · Continuous random variables and pdfs · E(aX + b) and Var(aX + b)",
      "questions": 9,
      "marks": 72,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Probability_Distributions__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Probability_Distributions__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Differentiation",
      "topics": "First principles · Chain, product and quotient rules · Tangents and normals · Implicit differentiation · Related rates · Stationary points and inflexion",
      "questions": 9,
      "marks": 61,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Differentiation__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Differentiation__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Integration",
      "topics": "Integration by substitution · Partial fractions · Integration by parts · Areas between curves · Volumes of revolution · Rates from integrals",
      "questions": 8,
      "marks": 67,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Integration__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Integration__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Differential Equations",
      "topics": "Separable equations · Homogeneous equations (y = vx) · Integrating factor · Euler's method · Logistic model · Maclaurin series from a differential equation",
      "questions": 8,
      "marks": 70,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Differential_Equations__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Differential_Equations__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Separable Differential Equations",
      "topics": "Separating variables · Initial conditions and y = f(x) · Integration by parts and substitution · Partial fractions · Exponential decay and Newton's law of cooling · Logistic equation · Modelling in context",
      "questions": 8,
      "marks": 63,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Separable_Differential_Equations__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Separable_Differential_Equations__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Homogeneous Differential Equations",
      "topics": "Recognising dy/dx = f(y/x) · The substitution y = vx · Implicit and explicit solutions · Initial conditions · Arctan, arcsin and partial fractions in v · Circles and tangent properties · GDC values from implicit solutions",
      "questions": 8,
      "marks": 65,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Homogeneous_Differential_Equations__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Homogeneous_Differential_Equations__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Integrating Factor",
      "topics": "Standard form and dividing through · Finding and showing the integrating factor · General and particular solutions · Integration by parts and substitution · Behaviour as x → ∞ · Mixing, circuit and falling-body models",
      "questions": 8,
      "marks": 65,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Integrating_Factor__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Integrating_Factor__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Kinematics",
      "topics": "Displacement, velocity and acceleration · Distance travelled · Velocity–time graphs · Related rates of motion · Optimising a journey · Motion from a differential equation",
      "questions": 8,
      "marks": 72,
      "qp": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Kinematics__QP.pdf",
      "ms": "papers/ib-aa-hl/Infinity_Chapter__IB_AA_HL__Kinematics__Mark_Scheme.pdf"
    }
  ],
  "ib-aa-sl": [
    {
      "group": "Number and algebra",
      "title": "Sequences and Series",
      "topics": "Arithmetic sequences and series · Geometric sequences and series · Sigma notation · Infinite geometric series · Financial applications · Modelling with sequences",
      "questions": 9,
      "marks": 70,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Sequences_and_Series__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Sequences_and_Series__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Exponentials and Logarithms",
      "topics": "Laws of logarithms · Change of base · Exponential equations · Logarithmic equations · Exponential models · Graphs of exponential and log functions",
      "questions": 9,
      "marks": 65,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Exponentials_and_Logarithms__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Exponentials_and_Logarithms__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Binomial Theorem",
      "topics": "Binomial expansion · General term · Coefficients · Term independent of x · Binomial coefficients · Unknown n or k",
      "questions": 10,
      "marks": 57,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Binomial_Theorem__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Binomial_Theorem__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Functions and Roots",
      "topics": "Domain and range · Composite functions · Inverse functions · Rational functions and asymptotes · Transformations of graphs · Roots of equations · Simple proof",
      "questions": 10,
      "marks": 67,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Functions_and_Roots__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Functions_and_Roots__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Quadratics",
      "topics": "Forms of a quadratic · Vertex and axis of symmetry · Discriminant · Quadratic inequalities · Tangents and intersections · Hidden quadratics",
      "questions": 9,
      "marks": 73,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Quadratics__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Quadratics__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Graphs",
      "topics": "Reading graphs and inverse functions · Rational functions and asymptotes · Transformations of graphs · Trigonometric graphs · Sketching with the GDC · Intersections with a line",
      "questions": 10,
      "marks": 72,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Graphs__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Graphs__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Radian Measure",
      "topics": "Radians and degrees · Arc length · Sector area and perimeter · Chords and segments · Composite circular shapes · Problems in context",
      "questions": 9,
      "marks": 61,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Radian_Measure__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Radian_Measure__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Trigonometry",
      "topics": "Exact values and the unit circle · Identities and double angles · Trigonometric equations · Sine and cosine rules · Ambiguous case · Elevation and area · Sinusoidal models",
      "questions": 10,
      "marks": 66,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Trigonometry__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Trigonometry__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Geometry",
      "topics": "Lines and perpendicular bisectors · Distance and midpoint in 3D · Volume and surface area of solids · Cones, pyramids and spheres · Angles in 3D solids · Scientific notation and optimising a box",
      "questions": 9,
      "marks": 68,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Geometry__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Geometry__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Statistics",
      "topics": "Mean, median and frequency tables · Variance and standard deviation · Box plots and outliers · Grouped data · Linear regression · Normal distribution",
      "questions": 10,
      "marks": 67,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Statistics__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Statistics__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Probability",
      "topics": "Venn diagrams · Combined and conditional events · Independent events · Tree diagrams · Sample spaces · Discrete random variables and expectation",
      "questions": 9,
      "marks": 62,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Probability__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Probability__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Differentiation",
      "topics": "Chain, product and quotient rules · Tangents and normals · Increasing and decreasing functions · Stationary points · Concavity and inflexion · Optimisation",
      "questions": 9,
      "marks": 61,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Differentiation__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Differentiation__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Integration",
      "topics": "Indefinite integrals · Integrating linear composites · Definite integrals · Boundary conditions · Area under a curve and between curves · Rates of change",
      "questions": 9,
      "marks": 61,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Integration__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Integration__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Kinematics",
      "topics": "Displacement, velocity and acceleration · Instantaneous rest and change of direction · Displacement and distance travelled · Initial conditions · Kinematics on the GDC · Two moving objects",
      "questions": 8,
      "marks": 65,
      "qp": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Kinematics__QP.pdf",
      "ms": "papers/ib-aa-sl/Infinity_Chapter__IB_AA_SL__Kinematics__Mark_Scheme.pdf"
    }
  ],
  "ib-ai-sl": [
    {
      "group": "Number and algebra",
      "title": "Financial Mathematics",
      "topics": "Compound interest · Depreciation · Annuities · Loans and amortisation · Inflation and real value · Financial app (TVM)",
      "questions": 9,
      "marks": 57,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Financial_Mathematics__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Financial_Mathematics__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Number Skills",
      "topics": "Standard form · Significant figures and decimal places · Percentage error · Estimation · Upper and lower bounds · Units",
      "questions": 9,
      "marks": 51,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Number_Skills__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Number_Skills__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Sequences and Series",
      "topics": "Arithmetic sequences · Geometric sequences · Sums of series · Sigma notation · Growth and decay · Comparing models",
      "questions": 9,
      "marks": 62,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Sequences_and_Series__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Sequences_and_Series__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Systems of Linear Equations",
      "topics": "Setting up equations from context · Two and three unknowns · Solving with a GDC · Fitting quadratic models · Fitting cubic models · Interpreting solutions",
      "questions": 8,
      "marks": 55,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Systems_of_Linear_Equations__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Systems_of_Linear_Equations__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Applications of Functions",
      "topics": "Linear models · Quadratic models · Exponential models · Logarithmic scales · Direct and inverse variation · Sinusoidal models",
      "questions": 8,
      "marks": 57,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Applications_of_Functions__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Applications_of_Functions__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Linear Equations and Graphs",
      "topics": "Gradient and intercepts · Forms of a straight line · Parallel and perpendicular lines · Midpoint and distance · Intersection of lines · Linear models in context",
      "questions": 8,
      "marks": 58,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Linear_Equations_and_Graphs__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Linear_Equations_and_Graphs__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Properties of Functions",
      "topics": "Domain and range · Inverse functions · Graphs of inverses · Asymptotes · Quadratic graphs · Using the GDC",
      "questions": 9,
      "marks": 55,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Properties_of_Functions__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Properties_of_Functions__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Geometry of 3D Shapes",
      "topics": "Distance and midpoint in 3D · Volume and surface area · Cones and frustums · Spheres and hemispheres · Right pyramids · Bounds and standard form",
      "questions": 8,
      "marks": 60,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Geometry_of_3D_Shapes__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Geometry_of_3D_Shapes__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Trigonometry",
      "topics": "Right-angled triangles · Angles of elevation and depression · Sine and cosine rules · Area of a triangle · Arcs and sectors · Bearings",
      "questions": 8,
      "marks": 58,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Trigonometry__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Trigonometry__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Voronoi Diagrams",
      "topics": "Sites, cells and edges · Perpendicular bisectors · Missing sites · Areas of cells · Nearest-neighbour interpolation · Largest empty circle",
      "questions": 8,
      "marks": 65,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Voronoi_Diagrams__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Voronoi_Diagrams__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Bivariate Statistics",
      "topics": "Scatter diagrams · Pearson's correlation coefficient · Regression line y on x · Interpolation and extrapolation · Spearman's rank correlation · Percentage error",
      "questions": 8,
      "marks": 66,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Bivariate_Statistics__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Bivariate_Statistics__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Descriptive Statistics",
      "topics": "Mean, median, mode and standard deviation · Frequency tables and charts · Box-and-whisker diagrams · Outliers · Cumulative frequency graphs · Comparing distributions",
      "questions": 8,
      "marks": 58,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Descriptive_Statistics__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Descriptive_Statistics__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Distributions",
      "topics": "Discrete random variables · Expected value and fair games · Binomial distribution · Normal distribution · Inverse normal · Expected frequencies",
      "questions": 9,
      "marks": 59,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Distributions__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Distributions__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Hypothesis Testing",
      "topics": "Null and alternative hypotheses · Chi-squared test for independence · Goodness of fit tests · Expected frequencies and degrees of freedom · Two-sample t-test · p-values and conclusions",
      "questions": 8,
      "marks": 59,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Hypothesis_Testing__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Hypothesis_Testing__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Probability",
      "topics": "Venn diagrams and set notation · Tree diagrams · Combined events · Selection without replacement · Independent events · Conditional probability",
      "questions": 9,
      "marks": 59,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Probability__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Probability__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Differentiation",
      "topics": "Derivatives of polynomials and negative powers · Gradients and rates of change · Tangents and normals · Increasing, decreasing and stationary points · Optimisation in context",
      "questions": 9,
      "marks": 62,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Differentiation__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Differentiation__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Integration",
      "topics": "Integrating polynomials · Finding a function from its derivative · Definite integrals and areas · Trapezoidal rule and percentage error · Integrating rates in context",
      "questions": 8,
      "marks": 60,
      "qp": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Integration__QP.pdf",
      "ms": "papers/ib-ai-sl/Infinity_Chapter__IB_AI_SL__Integration__Mark_Scheme.pdf"
    }
  ],
  "ib-ai-hl": [
    {
      "group": "Number and algebra",
      "title": "Complex Numbers",
      "topics": "Cartesian and polar forms · Argand diagrams · Modulus and argument · Products and powers · Geometry on the Argand diagram · Adding sinusoids with phasors",
      "questions": 9,
      "marks": 55,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Complex_Numbers__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Complex_Numbers__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Financial Mathematics",
      "topics": "Compound interest · Depreciation · Annuities · Loans and amortisation · Inflation and real value · Comparing investments",
      "questions": 9,
      "marks": 60,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Financial_Mathematics__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Financial_Mathematics__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Matrices",
      "topics": "Matrix operations · Inverses and matrix equations · Matrices in context · Transition matrices · Steady states · Eigenvalues and diagonalisation",
      "questions": 8,
      "marks": 57,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Matrices__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Matrices__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Number Skills",
      "topics": "Standard form · Significant figures and decimal places · Percentage error · Upper and lower bounds · Estimation · Laws of logarithms · Logarithmic scales",
      "questions": 9,
      "marks": 57,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Number_Skills__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Number_Skills__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Sequences and Series",
      "topics": "Arithmetic sequences and series · Geometric sequences and series · Sigma notation · Sum to infinity · Logarithms in series · Modelling with sequences",
      "questions": 9,
      "marks": 60,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Sequences_and_Series__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Sequences_and_Series__Mark_Scheme.pdf"
    },
    {
      "group": "Number and algebra",
      "title": "Systems of Linear Equations",
      "topics": "Setting up linear systems · Solving with the GDC and matrices · Fitting quadratic models · Fitting cubic models · Using a fitted model in context",
      "questions": 8,
      "marks": 63,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Systems_of_Linear_Equations__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Systems_of_Linear_Equations__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Applications of Functions",
      "topics": "Linear and piecewise models · Exponential models · Quadratic and cubic models · Inverse variation · Sinusoidal models",
      "questions": 8,
      "marks": 61,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Applications_of_Functions__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Applications_of_Functions__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Linear Equations and Graphs",
      "topics": "Gradient and intercepts · Equations of lines · Parallel and perpendicular lines · Midpoint and distance · Intersections and areas · Linear models",
      "questions": 8,
      "marks": 61,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Linear_Equations_and_Graphs__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Linear_Equations_and_Graphs__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Properties of Functions",
      "topics": "Domain and range · Composite functions · Inverse functions · Graphs of inverses · Functions in context",
      "questions": 8,
      "marks": 55,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Properties_of_Functions__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Properties_of_Functions__Mark_Scheme.pdf"
    },
    {
      "group": "Functions",
      "title": "Transformations",
      "topics": "Translations · Vertical and horizontal stretches · Reflections · Composite transformations · Images of points · Transformed models in context",
      "questions": 8,
      "marks": 59,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Transformations__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Transformations__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Geometric Transformations",
      "topics": "Transformation matrices · Rotations and reflections · Stretches and enlargements · Composite transformations · Area and determinants · Invariant points",
      "questions": 8,
      "marks": 53,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Geometric_Transformations__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Geometric_Transformations__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Geometry of 3D Shapes",
      "topics": "Distance and midpoint in 3D · Volume and surface area · Cones, pyramids and spheres · Frustums and composite solids · Angles in 3D solids · Upper and lower bounds",
      "questions": 9,
      "marks": 67,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Geometry_of_3D_Shapes__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Geometry_of_3D_Shapes__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Graph Theory",
      "topics": "Eulerian and Hamiltonian graphs · Minimum spanning trees · Adjacency matrices and walks · Chinese postman problem · Travelling salesman bounds",
      "questions": 8,
      "marks": 62,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Graph_Theory__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Graph_Theory__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Trigonometric Functions",
      "topics": "Unit circle and exact values · Amplitude, period and principal axis · Sinusoidal models · Solving with a GDC · Combining waves with complex numbers",
      "questions": 8,
      "marks": 62,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Trigonometric_Functions__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Trigonometric_Functions__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Trigonometry",
      "topics": "Right-angled trigonometry · Sine and cosine rules · Ambiguous case · Bearings · Arcs, sectors and segments · Angles in 3D",
      "questions": 8,
      "marks": 58,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Trigonometry__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Trigonometry__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Vectors",
      "topics": "Vector algebra and magnitude · Scalar product and angles · Vector product and areas · Vector equations of lines · Kinematics and closest approach · Intersecting lines",
      "questions": 8,
      "marks": 62,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Vectors__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Vectors__Mark_Scheme.pdf"
    },
    {
      "group": "Geometry and trigonometry",
      "title": "Voronoi Diagrams",
      "topics": "Sites, cells and edges · Perpendicular bisectors · Missing sites · Nearest neighbour interpolation · Largest empty circle · Cell areas",
      "questions": 8,
      "marks": 61,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Voronoi_Diagrams__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Voronoi_Diagrams__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Bivariate Statistics",
      "topics": "Scatter diagrams and Pearson's r · Regression lines · Spearman's rank correlation · Coefficient of determination · Sum of square residuals · Linearising with logarithms · Sinusoidal regression",
      "questions": 8,
      "marks": 59,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Bivariate_Statistics__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Bivariate_Statistics__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Descriptive Statistics",
      "topics": "Mean, median, mode and standard deviation · Frequency tables · Box-and-whisker diagrams and outliers · Cumulative frequency · Histograms and column graphs · Sampling",
      "questions": 9,
      "marks": 56,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Descriptive_Statistics__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Descriptive_Statistics__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Distributions",
      "topics": "Discrete random variables and fair games · Binomial distribution · Poisson distribution · Sums of Poisson variables · Normal distribution and inverse normal · Linear combinations of normal variables",
      "questions": 9,
      "marks": 56,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Distributions__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Distributions__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Estimation and Confidence Intervals",
      "topics": "Unbiased estimates of mean and variance · Z-intervals with known variance · T-intervals · Sample size and width · Confidence level from an interval · Paired samples",
      "questions": 8,
      "marks": 57,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Estimation_and_Confidence_Intervals__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Estimation_and_Confidence_Intervals__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Hypothesis Testing",
      "topics": "Chi-squared tests · Z-test for a mean · Two-sample t-test · Test for correlation · Binomial and Poisson tests · Critical regions · Type I and Type II errors",
      "questions": 8,
      "marks": 56,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Hypothesis_Testing__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Hypothesis_Testing__Mark_Scheme.pdf"
    },
    {
      "group": "Statistics and probability",
      "title": "Probability",
      "topics": "Venn diagrams · Tree diagrams · Conditional probability · Independent events · Sample spaces and expected value · Markov chains",
      "questions": 8,
      "marks": 69,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Probability__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Probability__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Coupled Differential Equations",
      "topics": "Setting up coupled systems · Eigenvalues and eigenvectors · General and particular solutions · Long-term behaviour and ratio · Equilibrium points · Euler's method for coupled systems · Second-order equations as coupled systems",
      "questions": 8,
      "marks": 70,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Coupled_Differential_Equations__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Coupled_Differential_Equations__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Differential Equations",
      "topics": "Separation of variables · Exponential decay models · Slope fields · Euler's method · Coupled linear systems and phase portraits · Predator-prey models",
      "questions": 8,
      "marks": 71,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Differential_Equations__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Differential_Equations__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Differentiation",
      "topics": "Chain, product and quotient rules · Tangents and normals · Graphs of f and f' · Second derivative and concavity · Related rates · Optimisation · Rates in exponential and logistic models",
      "questions": 9,
      "marks": 68,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Differentiation__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Differentiation__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Integration",
      "topics": "Integration by inspection · Finding a function from its derivative · Areas under and between curves · Trapezoidal rule · Volumes of revolution about both axes · Accumulated change from a rate",
      "questions": 8,
      "marks": 60,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Integration__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Integration__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Kinematics",
      "topics": "Displacement, velocity and acceleration · Velocity-time graphs · Displacement versus distance · Changes of direction · Piecewise and exponential motion models",
      "questions": 8,
      "marks": 69,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Kinematics__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Kinematics__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Phase Portraits",
      "topics": "Eigenvalues and eigenvectors · General solution · Six types of equilibrium · Sketching phase portraits · Predator-prey and competing species · Euler's method for coupled systems",
      "questions": 8,
      "marks": 94,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Phase_Portraits__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Phase_Portraits__Mark_Scheme.pdf"
    },
    {
      "group": "Calculus",
      "title": "Related Rates",
      "topics": "Chain rule with time · Circles and spheres · Ladders and Pythagoras · Cones and similar triangles · Moving objects and distance · Angles of elevation · Rates from a given formula",
      "questions": 8,
      "marks": 63,
      "qp": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Related_Rates__QP.pdf",
      "ms": "papers/ib-ai-hl/Infinity_Chapter__IB_AI_HL__Related_Rates__Mark_Scheme.pdf"
    }
  ]
};

const IB_EXTRAS = {
  "ib-aa-sl": {
    "booklet": "papers/ib-aa-sl/Infinity_IB_AA_SL_Formula_Booklet.pdf",
    "sheets": [
      {
        "title": "Calculus",
        "topics": "Differentiation rules: chain, product, quotient · Tangents and normals · Stationary points, optimisation and concavity · Indefinite and definite integration, substitution by inspection · Area under and between curves · Kinematics",
        "questions": 20,
        "marks": 130,
        "qp": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Calculus__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Calculus__Mark_Scheme.pdf"
      },
      {
        "title": "Functions",
        "topics": "Equations of lines · Domain, range, composite and inverse functions · Quadratics: discriminant, vertex and factorised forms · Rational (reciprocal) functions and asymptotes · Exponential and logarithmic functions and models · Transformations of graphs",
        "questions": 20,
        "marks": 129,
        "qp": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Functions__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Functions__Mark_Scheme.pdf"
      },
      {
        "title": "Geometry and trigonometry",
        "topics": "3D solids, volume, surface area and angles in 3D · Right-angled trigonometry, sine rule, cosine rule, area, bearings · Radian measure, arc length and sector area · Unit circle, identities and double angle formulas · Trigonometric equations · Graphs and models of circular functions",
        "questions": 20,
        "marks": 130,
        "qp": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Geometry_and_trigonometry__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Geometry_and_trigonometry__Mark_Scheme.pdf"
      },
      {
        "title": "Number and algebra",
        "topics": "Arithmetic sequences and series · Geometric sequences and series, sum to infinity · Financial applications: compound interest, depreciation · Exponents and logarithms, solving exponential equations · Binomial theorem · Approximation, scientific notation and simple deductive proof",
        "questions": 22,
        "marks": 130,
        "qp": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Number_and_algebra__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Number_and_algebra__Mark_Scheme.pdf"
      },
      {
        "title": "Statistics and probability",
        "topics": "Sampling and descriptive statistics, box plots, cumulative frequency · Correlation and regression · Probability: Venn and tree diagrams, conditional probability, independence · Discrete random variables · Binomial distribution · Normal distribution",
        "questions": 21,
        "marks": 133,
        "qp": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Statistics_and_probability__QP.pdf",
        "ms": "papers/ib-aa-sl/Infinity_Topic__IB_AA_SL__Statistics_and_probability__Mark_Scheme.pdf"
      }
    ],
    "papers": {
      "1": {
        "meta": "Non-calculator · 1 hour 30 minutes · 80 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Coordinate geometry · Functions and inverses · Trigonometric equations and graphs · Sequences · Differential calculus · Kinematics",
          "marks": 80,
          "qp": "papers/ib-aa-sl/Infinity_Set_A__IB_AA_SL_Paper1__QP.pdf",
          "ms": "papers/ib-aa-sl/Infinity_Set_A__IB_AA_SL_Paper1__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Functions and transformations · Integration and area · Statistics and probability distributions · Proof and the binomial theorem · Quadratics and tangents",
          "marks": 80,
          "qp": "papers/ib-aa-sl/Infinity_Set_B__IB_AA_SL_Paper1__QP.pdf",
          "ms": "papers/ib-aa-sl/Infinity_Set_B__IB_AA_SL_Paper1__Mark_Scheme.pdf"
        }
      },
      "2": {
        "meta": "Calculator · 1 hour 30 minutes · 80 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Trigonometry and bearings · Exponential models · Regression · Normal and binomial distributions · Binomial theorem · Circular measure and calculus",
          "marks": 80,
          "qp": "papers/ib-aa-sl/Infinity_Set_A__IB_AA_SL_Paper2__QP.pdf",
          "ms": "papers/ib-aa-sl/Infinity_Set_A__IB_AA_SL_Paper2__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Trigonometry and 3D geometry · Exponential models · Statistics and discrete distributions · Kinematics and optimisation · Rational functions and inverses · Normal and binomial distributions",
          "marks": 80,
          "qp": "papers/ib-aa-sl/Infinity_Set_B__IB_AA_SL_Paper2__QP.pdf",
          "ms": "papers/ib-aa-sl/Infinity_Set_B__IB_AA_SL_Paper2__Mark_Scheme.pdf"
        }
      }
    }
  },
  "ib-aa-hl": {
    "booklet": "papers/ib-aa-hl/Infinity_IB_AA_HL_Formula_Booklet.pdf",
    "sheets": [
      {
        "title": "Calculus",
        "topics": "Limits, first principles, chain, product, quotient and implicit differentiation · Tangents, normals, optimisation and related rates · Integration by substitution, by parts and partial fractions · Areas and volumes of revolution · Kinematics · Differential equations: separable, homogeneous, integrating factor and Euler's method · Maclaurin series and l'Hôpital's rule",
        "questions": 21,
        "marks": 162,
        "qp": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Calculus__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Calculus__Mark_Scheme.pdf"
      },
      {
        "title": "Functions",
        "topics": "Lines, domain, range, composite and inverse functions · Quadratics and the discriminant · Transformations of graphs · Rational functions and asymptotes · Exponential and logarithmic functions and models · Polynomials: factor and remainder theorem, sum and product of roots · Modulus, inequalities, odd/even and self-inverse functions",
        "questions": 21,
        "marks": 150,
        "qp": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Functions__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Functions__Mark_Scheme.pdf"
      },
      {
        "title": "Geometry and trigonometry",
        "topics": "3D solids, radian measure, arcs and sectors · Sine rule, cosine rule (incl. ambiguous case), area, bearings · Trigonometric identities and equations (compound and double angle, reciprocal and inverse functions) · Graphs and models of circular functions · Vectors: scalar and vector product, angles, areas · Lines and planes in 3D: intersections, angles, distances",
        "questions": 24,
        "marks": 186,
        "qp": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Geometry_and_trigonometry__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Geometry_and_trigonometry__Mark_Scheme.pdf"
      },
      {
        "title": "Number and algebra",
        "topics": "Arithmetic and geometric sequences and series, sum to infinity, financial applications · Exponents and logarithms · Binomial theorem (incl. fractional/negative index) · Counting principles: permutations and combinations · Partial fractions and systems of linear equations · Complex numbers: Cartesian, polar and Euler form, De Moivre, roots · Proof: induction, contradiction, counterexample",
        "questions": 22,
        "marks": 150,
        "qp": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Number_and_algebra__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Number_and_algebra__Mark_Scheme.pdf"
      },
      {
        "title": "Statistics and probability",
        "topics": "Descriptive statistics and sampling · Correlation and regression · Probability: Venn and tree diagrams, conditional probability, Bayes' theorem · Discrete random variables and the binomial distribution · Normal distribution, standardisation, inverse normal · Continuous random variables: pdf, median, mode, E(X), Var(X), linear transformations",
        "questions": 22,
        "marks": 167,
        "qp": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Statistics_and_probability__QP.pdf",
        "ms": "papers/ib-aa-hl/Infinity_Topic__IB_AA_HL__Statistics_and_probability__Mark_Scheme.pdf"
      }
    ],
    "papers": {
      "1": {
        "meta": "Non-calculator · 2 hours · 110 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Functions and logarithms · Sequences and binomial theorem · Proof by induction · Complex numbers and De Moivre's theorem · Integration by parts and limits · Maclaurin series",
          "marks": 110,
          "qp": "papers/ib-aa-hl/Infinity_Set_A__IB_AA_HL_Paper1__QP.pdf",
          "ms": "papers/ib-aa-hl/Infinity_Set_A__IB_AA_HL_Paper1__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Functions and graphs · Statistics and probability · Trigonometry and complex numbers · Proof and polynomials · Series and calculus · Vectors and planes",
          "marks": 110,
          "qp": "papers/ib-aa-hl/Infinity_Set_B__IB_AA_HL_Paper1__QP.pdf",
          "ms": "papers/ib-aa-hl/Infinity_Set_B__IB_AA_HL_Paper1__Mark_Scheme.pdf"
        }
      },
      "2": {
        "meta": "Calculator · 2 hours · 110 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "3D vectors, lines and planes · Graphs and transformations · Circular measure and kinematics · Probability distributions and the normal distribution · Counting principles · Differential equations and Euler's method",
          "marks": 110,
          "qp": "papers/ib-aa-hl/Infinity_Set_A__IB_AA_HL_Paper2__QP.pdf",
          "ms": "papers/ib-aa-hl/Infinity_Set_A__IB_AA_HL_Paper2__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Statistics and conditional probability · Circular functions and modelling · Binomial theorem and complex numbers · Limits, lines and planes · Areas, volumes of revolution and related rates · Continuous random variables",
          "marks": 110,
          "qp": "papers/ib-aa-hl/Infinity_Set_B__IB_AA_HL_Paper2__QP.pdf",
          "ms": "papers/ib-aa-hl/Infinity_Set_B__IB_AA_HL_Paper2__Mark_Scheme.pdf"
        }
      },
      "3": {
        "meta": "Calculator · 1 hour · 55 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Families of cubic curves · Stationary points and the second derivative · Proof · Orthogonal families of curves · Implicit differentiation · Separable and homogeneous differential equations",
          "marks": 55,
          "qp": "papers/ib-aa-hl/Infinity_Set_A__IB_AA_HL_Paper3__QP.pdf",
          "ms": "papers/ib-aa-hl/Infinity_Set_A__IB_AA_HL_Paper3__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Regular polygons and trigonometry · Maclaurin series and limits · Diophantine equations · Surface area of revolution · Implicit and chain-rule differentiation · Transformations of graphs",
          "marks": 55,
          "qp": "papers/ib-aa-hl/Infinity_Set_B__IB_AA_HL_Paper3__QP.pdf",
          "ms": "papers/ib-aa-hl/Infinity_Set_B__IB_AA_HL_Paper3__Mark_Scheme.pdf"
        }
      }
    }
  },
  "ib-ai-sl": {
    "booklet": "papers/ib-ai-sl/Infinity_IB_AI_SL_Formula_Booklet.pdf",
    "sheets": [
      {
        "title": "Calculus",
        "topics": "Derivatives, gradients and rates of change · Tangents and normals · Stationary points and optimisation · Integration: antiderivatives, definite integrals and areas · Trapezoidal rule",
        "questions": 21,
        "marks": 130,
        "qp": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Calculus__QP.pdf",
        "ms": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Calculus__Mark_Scheme.pdf"
      },
      {
        "title": "Functions",
        "topics": "Equations of lines and gradients · Properties of functions: domain, range, inverse, graphs · Linear and piecewise models · Quadratic models · Exponential models · Cubic, sinusoidal and direct/inverse variation models",
        "questions": 24,
        "marks": 130,
        "qp": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Functions__QP.pdf",
        "ms": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Functions__Mark_Scheme.pdf"
      },
      {
        "title": "Geometry and trigonometry",
        "topics": "3D shapes: volume, surface area, angles in 3D · Right-angled trigonometry, sine and cosine rules, area, bearings · Arcs and sectors · Coordinate geometry: distance, midpoint, perpendicular bisectors · Voronoi diagrams",
        "questions": 21,
        "marks": 131,
        "qp": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Geometry_and_trigonometry__QP.pdf",
        "ms": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Geometry_and_trigonometry__Mark_Scheme.pdf"
      },
      {
        "title": "Number and algebra",
        "topics": "Number skills: standard form, rounding, upper and lower bounds, percentage error · Arithmetic sequences and simple interest · Geometric sequences and compound interest · Financial mathematics: loans, annuities, amortization · Laws of exponents and logarithms · Systems of linear equations and polynomial equations with GDC",
        "questions": 24,
        "marks": 130,
        "qp": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Number_and_algebra__QP.pdf",
        "ms": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Number_and_algebra__Mark_Scheme.pdf"
      },
      {
        "title": "Statistics and probability",
        "topics": "Descriptive statistics, box plots and cumulative frequency · Bivariate statistics: Pearson, Spearman and regression · Probability: Venn and tree diagrams, conditional probability · Discrete random variables and the binomial distribution · Normal distribution · Hypothesis testing: chi-squared test for independence, goodness of fit, t-test",
        "questions": 24,
        "marks": 130,
        "qp": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Statistics_and_probability__QP.pdf",
        "ms": "papers/ib-ai-sl/Infinity_Topic__IB_AI_SL__Statistics_and_probability__Mark_Scheme.pdf"
      }
    ],
    "papers": {
      "1": {
        "meta": "Calculator · 1 hour 30 minutes · 80 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Number and financial maths · Statistics, Spearman's rank and chi-squared · Voronoi diagrams and 3D shapes · Normal distribution and probability · Functions, models and calculus",
          "marks": 80,
          "qp": "papers/ib-ai-sl/Infinity_Set_A__IB_AI_SL_Paper1__QP.pdf",
          "ms": "papers/ib-ai-sl/Infinity_Set_A__IB_AI_SL_Paper1__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Trigonometry, 3D geometry and bounds · Financial maths, sequences and logarithms · t-test and conditional probability · Normal distribution · Functions, models and calculus",
          "marks": 80,
          "qp": "papers/ib-ai-sl/Infinity_Set_B__IB_AI_SL_Paper1__QP.pdf",
          "ms": "papers/ib-ai-sl/Infinity_Set_B__IB_AI_SL_Paper1__Mark_Scheme.pdf"
        }
      },
      "2": {
        "meta": "Calculator · 1 hour 30 minutes · 80 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Grouped data and box plots · Sine rule, cosine rule and circular sectors · Voronoi diagrams · Venn diagrams and the binomial distribution · Differentiation, integration and optimisation",
          "marks": 80,
          "qp": "papers/ib-ai-sl/Infinity_Set_A__IB_AI_SL_Paper2__QP.pdf",
          "ms": "papers/ib-ai-sl/Infinity_Set_A__IB_AI_SL_Paper2__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Cumulative frequency and the χ² goodness of fit test · Right-angled trigonometry and circular arcs · Loans and amortization · Sinusoidal models · Differentiation and optimisation",
          "marks": 80,
          "qp": "papers/ib-ai-sl/Infinity_Set_B__IB_AI_SL_Paper2__QP.pdf",
          "ms": "papers/ib-ai-sl/Infinity_Set_B__IB_AI_SL_Paper2__Mark_Scheme.pdf"
        }
      }
    }
  },
  "ib-ai-hl": {
    "booklet": "papers/ib-ai-hl/Infinity_IB_AI_HL_Formula_Booklet.pdf",
    "sheets": [
      {
        "title": "Calculus",
        "topics": "Differentiation, tangents and optimisation · Related rates and second derivatives · Integration: definite integrals, areas, trapezoidal rule, volumes of revolution · Kinematics · Differential equations: separation of variables, slope fields, Euler's method · Coupled differential equations and phase portraits",
        "questions": 23,
        "marks": 150,
        "qp": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Calculus__QP.pdf",
        "ms": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Calculus__Mark_Scheme.pdf"
      },
      {
        "title": "Functions",
        "topics": "Linear models and properties of functions (domain, range, inverse, composite) · Quadratic, cubic and direct/inverse variation models · Exponential, logistic and logarithmic models · Sinusoidal models · Transformations of graphs · Linearising data with logarithms (semi-log and log-log)",
        "questions": 21,
        "marks": 150,
        "qp": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Functions__QP.pdf",
        "ms": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Functions__Mark_Scheme.pdf"
      },
      {
        "title": "Geometry and trigonometry",
        "topics": "3D shapes, right-angled trigonometry, sine and cosine rules, bearings, arcs and sectors · Trigonometric functions, identities and radians · Vectors: lines, scalar and vector product, vector kinematics · Geometric transformations with matrices · Graph theory: adjacency matrices, walks, minimum spanning trees, Chinese postman, travelling salesman · Voronoi diagrams",
        "questions": 22,
        "marks": 150,
        "qp": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Geometry_and_trigonometry__QP.pdf",
        "ms": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Geometry_and_trigonometry__Mark_Scheme.pdf"
      },
      {
        "title": "Number and algebra",
        "topics": "Number skills, percentage error and logarithmic scales · Sequences, series and financial mathematics (loans, amortization, annuities) · Systems of linear equations · Complex numbers: forms, operations and applications · Matrices: operations, determinants and inverses · Eigenvalues, eigenvectors, diagonalisation and Markov chains",
        "questions": 22,
        "marks": 150,
        "qp": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Number_and_algebra__QP.pdf",
        "ms": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Number_and_algebra__Mark_Scheme.pdf"
      },
      {
        "title": "Statistics and probability",
        "topics": "Descriptive statistics and sampling · Bivariate statistics: Pearson, Spearman, regression, non-linear regression · Probability and discrete distributions (binomial, Poisson) · Normal distribution and linear combinations of random variables · Estimation and confidence intervals · Hypothesis testing: chi-squared, t-tests, binomial/Poisson tests, Type I and II errors",
        "questions": 24,
        "marks": 150,
        "qp": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Statistics_and_probability__QP.pdf",
        "ms": "papers/ib-ai-hl/Infinity_Topic__IB_AI_HL__Statistics_and_probability__Mark_Scheme.pdf"
      }
    ],
    "papers": {
      "1": {
        "meta": "Calculator · 2 hours · 110 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Sequences, bounds and complex numbers · Functions, inverses and trigonometric models · Bearings, Voronoi diagrams and vectors · Probability, regression, Markov chains and the Poisson distribution · Calculus, volumes of revolution and slope fields",
          "marks": 110,
          "qp": "papers/ib-ai-hl/Infinity_Set_A__IB_AI_HL_Paper1__QP.pdf",
          "ms": "papers/ib-ai-hl/Infinity_Set_A__IB_AI_HL_Paper1__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Linear systems, loans and logarithmic scales · 3D trigonometry, vectors and graph transformations · Chi-squared, normal and binomial hypothesis tests · Graph theory and adjacency matrices · Related rates, phase portraits and Euler's method",
          "marks": 110,
          "qp": "papers/ib-ai-hl/Infinity_Set_B__IB_AI_HL_Paper1__QP.pdf",
          "ms": "papers/ib-ai-hl/Infinity_Set_B__IB_AI_HL_Paper1__Mark_Scheme.pdf"
        }
      },
      "2": {
        "meta": "Calculator · 2 hours · 110 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Circular arcs and sectors · Cumulative frequency and chi-squared goodness of fit · Loans and amortization · Logistic models and derivatives · Graph theory: walks, route inspection and travelling salesman · Matrix transformations · Normal and binomial distributions with hypothesis tests",
          "marks": 110,
          "qp": "papers/ib-ai-hl/Infinity_Set_A__IB_AI_HL_Paper2__QP.pdf",
          "ms": "papers/ib-ai-hl/Infinity_Set_A__IB_AI_HL_Paper2__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Quartiles, outliers and Spearman's rank · Circular segments and rates of change · Sampling and the t-test · Coupled differential equations and Euler's method · Binomial expected values · Transformations of graphs and matrices",
          "marks": 110,
          "qp": "papers/ib-ai-hl/Infinity_Set_B__IB_AI_HL_Paper2__QP.pdf",
          "ms": "papers/ib-ai-hl/Infinity_Set_B__IB_AI_HL_Paper2__Mark_Scheme.pdf"
        }
      },
      "3": {
        "meta": "Calculator · 1 hour · 55 marks",
        "set": {
          "title": "Infinity Set A",
          "topics": "Differential equations and the chain rule · Separating variables and limiting values · Euler's method and model evaluation · Logarithmic functions and calculus · Probability and expected value · Information theory",
          "marks": 55,
          "qp": "papers/ib-ai-hl/Infinity_Set_A__IB_AI_HL_Paper3__QP.pdf",
          "ms": "papers/ib-ai-hl/Infinity_Set_A__IB_AI_HL_Paper3__Mark_Scheme.pdf"
        },
        "setB": {
          "title": "Infinity Set B",
          "topics": "Optimisation with calculus and the GDC · Refraction-type route problems · Binomial model and χ² goodness of fit · Markov chains and transition matrices · Eigenvalues, eigenvectors and steady state",
          "marks": 55,
          "qp": "papers/ib-ai-hl/Infinity_Set_B__IB_AI_HL_Paper3__QP.pdf",
          "ms": "papers/ib-ai-hl/Infinity_Set_B__IB_AI_HL_Paper3__Mark_Scheme.pdf"
        }
      }
    }
  }
};

const CATALOG = [
  {
    id: "igcse-0580",
    course: "IGCSE Mathematics",
    code: "Cambridge 0580 · Extended",
    board: "cambridge",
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
          },
          {
            title: "Infinity Set B",
            topics: "Indices · Vectors · Percentages · Inequalities · Factorising · Simultaneous equations · Mensuration · Averages · Scale drawing & bearings · Inverse proportion · Recurring decimals · Coordinate geometry · Sequences · Algebraic fractions · Cumulative frequency · Transformations · Circle theorems · Probability · Rearranging formulae · Tangents to a curve · Differentiation",
            marks: 100,
            qp: "papers/0580/Infinity_Set_B__0580_Paper2__QP.pdf",
            ms: "papers/0580/Infinity_Set_B__0580_Paper2__Mark_Scheme.pdf"
          }
        ],
        bonus: [
          {
            title: "Advanced Set A",
            topics: "Indices & surds · Polygons & circle theorems · Sets · Bearings · Transformations · Sequences · Inequalities · Mensuration · Probability · Vectors · Functions · Trig graphs · Differentiation",
            marks: 100,
            qp: "papers/0580/Infinity_Advanced__0580_Bonus_Paper2__QP.pdf?v=3",
            ms: "papers/0580/Infinity_Advanced__0580_Bonus_Paper2__Mark_Scheme.pdf?v=3"
          },
          {
            title: "Advanced Set B",
            topics: "Standard form · Recurring decimals · Parallel lines · Proportion · Speed–time graphs · Constructions · Algebra · Coordinate geometry · Similar shapes · Probability · Circle theorems · Indices · Transformations · Sequences · Functions · Vectors · Differentiation · Trig graphs",
            marks: 100,
            qp: "papers/0580/Infinity_Advanced__0580_Bonus_Paper2__Set_B__QP.pdf?v=3",
            ms: "papers/0580/Infinity_Advanced__0580_Bonus_Paper2__Set_B__Mark_Scheme.pdf?v=3"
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
            topics: "Finance · Cubic graphs · Sine & cosine rules · Cumulative frequency · Mensuration · 3-D trigonometry · Probability · Functions · Differentiation · Sequences",
            marks: 100,
            qp: "papers/0580/Infinity_Advanced__0580_Bonus_Paper4__QP.pdf?v=3",
            ms: "papers/0580/Infinity_Advanced__0580_Bonus_Paper4__Mark_Scheme.pdf?v=3"
          },
          {
            title: "Advanced Set B",
            topics: "Money & percentages · Transformations · Histograms · Bearings · Sectors & cones · Quadratics · Vectors · Scatter diagrams · Differentiation · Venn diagrams · Functions",
            marks: 100,
            qp: "papers/0580/Infinity_Advanced__0580_Bonus_Paper4__Set_B__QP.pdf?v=3",
            ms: "papers/0580/Infinity_Advanced__0580_Bonus_Paper4__Set_B__Mark_Scheme.pdf?v=3"
          }
        ]
      }
    ],
    booklets: [
      { title: "Formula booklet — Paper 2", desc: "Non-calculator essentials: the formulae and results you're expected to recall for 0580 Paper 2.", href: "papers/0580/Infinity_0580_Formula_Sheet_Paper2.pdf" },
      { title: "Formula booklet — Paper 4", desc: "Calculator-paper reference: key formulae, rules and techniques for 0580 Paper 4.", href: "papers/0580/Infinity_0580_Formula_Sheet_Paper4.pdf" },
      { title: "Topic Recap — every topic", desc: "Quick things to remember across all Extended topics, on one printable sheet.", href: "papers/0580/Infinity_0580_Topic_Recap.pdf" }
    ],
    topicSheets: [
      { title: "Trigonometry", topics: "Angle of elevation · Trig equations · 3-D trigonometry · Sine & cosine rules · Right-angled trig", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Trigonometry__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Trigonometry__Mark_Scheme.pdf" },
      { title: "Circle theorems", topics: "Cyclic quadrilaterals · Angle at the centre · Alternate segment · Tangent properties · Tangent-parallel proofs", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Circle_theorems__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Circle_theorems__Mark_Scheme.pdf" },
      { title: "Congruence & similarity proofs", topics: "Congruence criteria SSS, SAS, ASA, RHS · Completing a proof · Writing a full proof with reasons · Similar triangles from parallel lines · Similar triangles in circles · Lengths & areas from similar triangles", marks: 50, qp: "papers/0580/Infinity_Topic__0580__Congruence_and_similarity_proofs__QP.pdf", ms: "papers/0580/Infinity_Topic__0580__Congruence_and_similarity_proofs__Mark_Scheme.pdf" },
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
    board: "cambridge",
    tab: { code: "0606", name: "Add Maths" },
    booklets: [{ title: "Formula booklet — 0606", desc: "", href: "papers/0606/Infinity_0606_Formula_Booklet.pdf" }],
    topicMeta: "50 marks each",
    topicSheets: [
      { title: "Arithmetic and geometric progressions", topics: "Recognising APs and GPs · nth term and sums · Sum to infinity · Convergence · Least n problems · Savings and salaries", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Arithmetic_and_geometric_progressions__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Arithmetic_and_geometric_progressions__Mark_Scheme.pdf" },
      { title: "Binomial expansion", topics: "Expanding (a + b)^n · General term · Coefficient of a power · Term independent of x · Products of expansions · Unknown n or constant", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Binomial_expansion__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Binomial_expansion__Mark_Scheme.pdf" },
      { title: "Circular measure", topics: "Radians · Arc length · Sector area · Segments · Perimeters · Composite shapes", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Circular_measure__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Circular_measure__Mark_Scheme.pdf" },
      { title: "Coordinate geometry of the circle", topics: "Equation of a circle · Centre and radius · Tangents · Line meets circle · Chords · Two circles", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Coordinate_geometry_of_the_circle__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Coordinate_geometry_of_the_circle__Mark_Scheme.pdf" },
      { title: "Differentiation", topics: "Standard derivatives · Chain, product and quotient rules · Tangents and normals · Stationary points · Rates of change · Small increments · Maxima and minima", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Differentiation__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Differentiation__Mark_Scheme.pdf" },
      { title: "Equations, inequalities and graphs", topics: "Modulus equations · Modulus inequalities · Substitution to a quadratic · Cubic graphs and their moduli · Cubic inequalities · Simultaneous equations", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Equations_inequalities_and_graphs__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Equations_inequalities_and_graphs__Mark_Scheme.pdf" },
      { title: "Functions", topics: "Domain and range · Composite functions · Inverse functions · Modulus graphs · Restricted domains · Reflection in y = x", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Functions__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Functions__Mark_Scheme.pdf" },
      { title: "Integration", topics: "Indefinite integrals · Finding a curve from its gradient · Differentiate then integrate · Definite integrals · Area under a curve · Area between a curve and a line", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Integration__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Integration__Mark_Scheme.pdf" },
      { title: "Kinematics", topics: "Displacement, velocity and acceleration · Instantaneous rest · Distance travelled · Exponential and trigonometric motion · Displacement–time graphs · Velocity–time and acceleration–time graphs", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Kinematics__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Kinematics__Mark_Scheme.pdf" },
      { title: "Linearisation", topics: "Straight-line form Y = mX + c · Logarithmic relationships · Exponential relationships · Powers, roots & reciprocals · Reading a line of best fit · Drawing the graph from a table", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Linearisation__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Linearisation__Mark_Scheme.pdf" },
      { title: "Logarithms and exponentials", topics: "Laws of logarithms · Change of base · Exponential equations · Logarithmic equations · Graphs of exponential and logarithmic functions", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Logarithms_and_exponentials__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Logarithms_and_exponentials__Mark_Scheme.pdf" },
      { title: "Permutations and combinations", topics: "Factorials · nPr and nCr · Arrangements with conditions · Numbers from digits · Committees · At least one", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Permutations_and_combinations__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Permutations_and_combinations__Mark_Scheme.pdf" },
      { title: "Polynomials", topics: "Remainder theorem · Factor theorem · Unknown coefficients · Algebraic division · Factorising cubics · Solving cubic equations", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Polynomials__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Polynomials__Mark_Scheme.pdf" },
      { title: "Quadratic functions", topics: "Completing the square · Maximum and minimum · Sketching and range · Discriminant · Line and curve · Quadratic inequalities", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Quadratic_functions__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Quadratic_functions__Mark_Scheme.pdf" },
      { title: "Related rates", topics: "Chain rule for rates · Circles, spheres & cubes · Volume & surface area · Rates on a curve · Small changes · Water flowing into containers", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Related_rates__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Related_rates__Mark_Scheme.pdf" },
      { title: "Straight-line graphs", topics: "Equation of a line · Parallel and perpendicular · Midpoint and length · Areas from coordinates · Line meets curve · Linear law", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Straight-line_graphs__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Straight-line_graphs__Mark_Scheme.pdf" },
      { title: "Trigonometry", topics: "Six trigonometric functions · Amplitude and period · Graphs · Identities · Equations in degrees and radians · Proofs", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Trigonometry__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Trigonometry__Mark_Scheme.pdf" },
      { title: "Vectors", topics: "Position and unit vectors · Magnitude · Vector geometry with ratios · Resultant velocity · r = r₀ + tv · Collisions · River and wind problems", marks: 50, qp: "papers/0606/Infinity_Topic__0606__Vectors__QP.pdf", ms: "papers/0606/Infinity_Topic__0606__Vectors__Mark_Scheme.pdf" }
    ],
    papers: [
      {
        name: "Paper 1",
        meta: "Non-calculator · 2 hours · 80 marks",
        note: "Functions, calculus, trigonometry.",
        sample: [{ title: "Infinity Set A", topics: "Quadratics · Circular measure · Logarithms · Calculus · Functions", marks: 80, qp: "papers/0606/Infinity_Set_A__0606_Paper1__QP.pdf?v=2", ms: "papers/0606/Infinity_Set_A__0606_Paper1__Mark_Scheme.pdf?v=2" },
          { title: "Infinity Set B", topics: "Modulus graphs · Permutations · Logarithms · Binomial · Polynomials · Calculus · Kinematics", marks: 80, qp: "papers/0606/Infinity_Set_B__0606_Paper1__QP.pdf", ms: "papers/0606/Infinity_Set_B__0606_Paper1__Mark_Scheme.pdf" }],
        bonus: []
      },
      {
        name: "Paper 2",
        meta: "Calculator · 2 hours · 80 marks",
        note: "Structured problem solving.",
        sample: [{ title: "Infinity Set A", topics: "Kinematics · Vectors · Binomial · Calculus · Functions", marks: 80, qp: "papers/0606/Infinity_Set_A__0606_Paper2__QP.pdf?v=2", ms: "papers/0606/Infinity_Set_A__0606_Paper2__Mark_Scheme.pdf?v=2" },
          { title: "Infinity Set B", topics: "Trig graphs · Coordinate geometry · Circular measure · Vectors · Calculus · Kinematics", marks: 80, qp: "papers/0606/Infinity_Set_B__0606_Paper2__QP.pdf", ms: "papers/0606/Infinity_Set_B__0606_Paper2__Mark_Scheme.pdf" }],
        bonus: []
      }
    ]
  },
  {
    id: "igcse-0607",
    course: "IGCSE International Mathematics",
    code: "Cambridge 0607 · Extended",
    board: "cambridge",
    tab: { code: "0607", name: "Intl Maths" },
    booklets: [{ title: "Formula booklet — 0607", desc: "", href: "papers/0607/Infinity_0607_Formula_Booklet.pdf" }],
    topicMeta: "50 marks each",
    topicSheets: [
      { title: "Algebraic manipulation", topics: "Expanding brackets · Factorising · Cubics with a given factor · Algebraic fractions · Indices · Changing the subject", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Algebraic_manipulation__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Algebraic_manipulation__Mark_Scheme.pdf" },
      { title: "Circle theorems", topics: "Angle in a semicircle · Angle at the centre · Angles in the same segment · Cyclic quadrilaterals · Tangents and radii · Chords and the centre · Alternate segment theorem · Similar triangles in circles", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Circle_theorems__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Circle_theorems__Mark_Scheme.pdf" },
      { title: "Coordinate geometry", topics: "Length and midpoint · Gradient · Equations of lines · Parallel and perpendicular lines · Perpendicular bisectors · Areas from coordinates", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Coordinate_geometry__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Coordinate_geometry__Mark_Scheme.pdf" },
      { title: "Equations and inequalities", topics: "Linear and fractional equations · Simultaneous equations · Quadratic equations · Forming equations · Linear and quadratic inequalities · Regions", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Equations_and_inequalities__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Equations_and_inequalities__Mark_Scheme.pdf" },
      { title: "Functions", topics: "Function notation · Domain and range · Composite functions · Inverse functions · Quadratic functions · Logarithms", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Functions__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Functions__Mark_Scheme.pdf" },
      { title: "Geometry", topics: "Angle facts · Polygons · Symmetry · Congruence · Similarity and scale factors · Circle theorems", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Geometry__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Geometry__Mark_Scheme.pdf" },
      { title: "Graphs and the GDC", topics: "Recognising graphs · Zeros and turning points · Intersections · Asymptotes · Transformations · Inequalities from graphs", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Graphs_and_the_GDC__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Graphs_and_the_GDC__Mark_Scheme.pdf" },
      { title: "Indices", topics: "Zero, negative and fractional indices · Rules of indices · Exponential equations · Indices in algebra and mensuration · Exponential graphs and decay · Simultaneous index equations", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Indices__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Indices__Mark_Scheme.pdf" },
      { title: "Mensuration", topics: "Unit conversions · Compound shapes · Arcs and sectors · Prisms and cylinders · Cones, pyramids and spheres · Frustums · Compound solids", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Mensuration__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Mensuration__Mark_Scheme.pdf" },
      { title: "Number", topics: "Types of number · Primes, HCF and LCM · Recurring decimals · Indices · Standard form · Bounds · Surds", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Number__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Number__Mark_Scheme.pdf" },
      { title: "Percentages and growth", topics: "Ratio and rates · Percentage change · Reverse percentages · Simple and compound interest · Exponential growth and decay · Currency conversion", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Percentages_and_growth__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Percentages_and_growth__Mark_Scheme.pdf" },
      { title: "Probability and sets", topics: "Set notation · Venn diagrams · Relative and expected frequency · Sample spaces · Tree diagrams · Mutually exclusive and independent events", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Probability_and_sets__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Probability_and_sets__Mark_Scheme.pdf" },
      { title: "Proportion and variation", topics: "Direct variation · Inverse variation · Squares, cubes and roots · Percentage change effects · Rates · Best value", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Proportion_and_variation__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Proportion_and_variation__Mark_Scheme.pdf" },
      { title: "Sequences", topics: "Term-to-term rules · Linear nth term · Patterns from diagrams · Quadratic sequences · Cubic sequences · Exponential sequences", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Sequences__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Sequences__Mark_Scheme.pdf" },
      { title: "Statistics", topics: "Averages and range · Quartiles and IQR · Grouped data · Cumulative frequency · Scatter diagrams · Linear regression on a GDC", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Statistics__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Statistics__Mark_Scheme.pdf" },
      { title: "Transformations and vectors", topics: "Reflections and rotations · Enlargement · Translation · Combined and inverse transformations · Column vectors and magnitude · Vector geometry", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Transformations_and_vectors__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Transformations_and_vectors__Mark_Scheme.pdf" },
      { title: "Trigonometry", topics: "Right-angled triangles · Elevation and depression · Sine and cosine rules · Bearings · Ambiguous case · 3D trigonometry · Trig graphs and equations", marks: 50, qp: "papers/0607/Infinity_Topic__0607__Trigonometry__QP.pdf", ms: "papers/0607/Infinity_Topic__0607__Trigonometry__Mark_Scheme.pdf" }
    ],
    papers: [
      {
        name: "Paper 2",
        meta: "Non-calculator · 1 hour 30 minutes · 75 marks",
        note: "",
        sample: [
          { title: "Infinity Set A", topics: "Standard form · Surds · Statistics · Sequences · Graphs · Probability · Trigonometry · Functions", marks: 75, qp: "papers/0607/Infinity_Set_A__0607_Paper2__QP.pdf", ms: "papers/0607/Infinity_Set_A__0607_Paper2__Mark_Scheme.pdf" },
          { title: "Infinity Set B", topics: "Number · Factorising · Surds · Sequences · Cumulative frequency · Functions · Graphs", marks: 75, qp: "papers/0607/Infinity_Set_B__0607_Paper2__QP.pdf", ms: "papers/0607/Infinity_Set_B__0607_Paper2__Mark_Scheme.pdf" }
        ],
        bonus: []
      },
      {
        name: "Paper 4",
        meta: "Calculator · 1 hour 30 minutes · 75 marks",
        note: "Extended structured questions.",
        sample: [
          { title: "Infinity Set A", topics: "Compound interest · Cumulative frequency · Regression · Mensuration · Probability · Bearings", marks: 75, qp: "papers/0607/Infinity_Set_A__0607_Paper4__QP.pdf", ms: "papers/0607/Infinity_Set_A__0607_Paper4__Mark_Scheme.pdf" },
          { title: "Infinity Set B", topics: "Currency · Sectors · Probability · Regression · Functions · Vectors · Bearings", marks: 75, qp: "papers/0607/Infinity_Set_B__0607_Paper4__QP.pdf", ms: "papers/0607/Infinity_Set_B__0607_Paper4__Mark_Scheme.pdf" }
        ],
        bonus: []
      },
      {
        name: "Paper 6",
        meta: "Calculator · 1 hour 30 minutes · 50 marks",
        note: "Investigation and modelling.",
        sample: [
          { title: "Infinity Set A", topics: "Investigation: diagonals on a tiled floor · Generalising with the highest common factor · Linear and exponential models · Graphs with a GDC · Testing and refining a model", marks: 50, qp: "papers/0607/Infinity_Set_A__0607_Paper6__QP.pdf", ms: "papers/0607/Infinity_Set_A__0607_Paper6__Mark_Scheme.pdf" },
          { title: "Infinity Set B", topics: "Investigation: painted cubes · Linear, quadratic and cubic patterns · Generalising and proving a rule · Modelling stopping distances · Quadratic models and the GDC · Testing and refining a model", marks: 50, qp: "papers/0607/Infinity_Set_B__0607_Paper6__QP.pdf", ms: "papers/0607/Infinity_Set_B__0607_Paper6__Mark_Scheme.pdf" }
        ],
        bonus: []
      }
    ]
  },
  {
    id: "alevel-9709-as",
    course: "A-Level Mathematics — AS",
    code: "Cambridge 9709 · AS Level",
    board: "cambridge",
    tab: { code: "9709 AS", name: "AS Level" },
    topicMeta: "Calculator · 1 hour · 50 marks each",
    topicSheets: [
      { group: "Pure 1", title: "Circular measure", topics: "Radians · Arc length · Sector area · Segments · Composite shaded regions · Exact answers", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P1__Circular_measure__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P1__Circular_measure__Mark_Scheme.pdf" },
      { group: "Pure 1", title: "Coordinate geometry", topics: "Parallel and perpendicular lines · Perpendicular bisectors · Equation of a circle · Tangents to a circle · Line and circle intersections", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P1__Coordinate_geometry__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P1__Coordinate_geometry__Mark_Scheme.pdf" },
      { group: "Pure 1", title: "Differentiation", topics: "Chain rule · Tangents and normals · Stationary points and their nature · Increasing and decreasing functions · Connected rates of change · Optimisation", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P1__Differentiation__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P1__Differentiation__Mark_Scheme.pdf" },
      { group: "Pure 1", title: "Functions", topics: "Domain and range · One-one functions · Composite functions · Inverse functions · Graphs of f and its inverse · Transformations of graphs", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P1__Functions__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P1__Functions__Mark_Scheme.pdf" },
      { group: "Pure 1", title: "Integration", topics: "Indefinite integrals · Definite and improper integrals · Finding a curve from its gradient · Area between curves · Area between a curve and a line · Volumes of revolution", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P1__Integration__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P1__Integration__Mark_Scheme.pdf" },
      { group: "Pure 1", title: "Quadratics", topics: "Completing the square · Discriminant · Line and curve intersections · Tangency · Quadratic inequalities · Disguised quadratics", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P1__Quadratics__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P1__Quadratics__Mark_Scheme.pdf" },
      { group: "Pure 1", title: "Series", topics: "Binomial expansion · Notation nCr · Arithmetic progressions · Geometric progressions · Sum to infinity · Problems in context", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P1__Series__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P1__Series__Mark_Scheme.pdf" },
      { group: "Pure 1", title: "Trigonometry", topics: "Exact values · Graphs of sin, cos and tan · Transformed trigonometric graphs · Identities · Trigonometric equations · Inverse notation", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P1__Trigonometry__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P1__Trigonometry__Mark_Scheme.pdf" },
      { group: "Statistics 1", title: "Discrete random variables", topics: "Probability distribution tables · E(X) and Var(X) · Binomial distribution · Geometric distribution · Mean and variance of B(n, p) · Modelling", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S1__Discrete_random_variables__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S1__Discrete_random_variables__Mark_Scheme.pdf" },
      { group: "Statistics 1", title: "Permutations and combinations", topics: "Arrangements with repeated letters · Restricted arrangements · Together and apart · Selections with conditions · Groups · Probability by counting", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S1__Permutations_and_combinations__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S1__Permutations_and_combinations__Mark_Scheme.pdf" },
      { group: "Statistics 1", title: "Probability", topics: "Sample spaces · Venn diagrams · Tree diagrams · Conditional probability · Independent events · Mutually exclusive events", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S1__Probability__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S1__Probability__Mark_Scheme.pdf" },
      { group: "Statistics 1", title: "Representation of data", topics: "Stem-and-leaf diagrams · Box-and-whisker plots · Histograms · Cumulative frequency graphs · Mean and standard deviation · Coded totals", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S1__Representation_of_data__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S1__Representation_of_data__Mark_Scheme.pdf" },
      { group: "Statistics 1", title: "The normal distribution", topics: "Standardising · Normal probabilities · Finding μ and σ · Sketching normal curves · Normal approximation to the binomial · Continuity correction", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S1__The_normal_distribution__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S1__The_normal_distribution__Mark_Scheme.pdf" }
    ],
    booklets: [
      { title: "Formula booklet — Pure 1", desc: "", href: "papers/9709/Infinity_9709_Formula_Booklet_Pure_1.pdf" },
      { title: "Formula booklet — Statistics 1", desc: "", href: "papers/9709/Infinity_9709_Formula_Booklet_Statistics_1.pdf" }
    ],
    papers: [
      {
        name: "Paper 1 — Pure Mathematics 1",
        meta: "Calculator · 1 hour 50 minutes · 75 marks",
        note: "Quadratics, functions, circular measure, calculus.",
        sample: [{ title: "Infinity Set A", topics: "Quadratics and functions · Coordinate geometry and circles · Circular measure and trigonometry · Series · Differentiation · Integration", marks: 75, qp: "papers/9709/Infinity_Set_A__9709_Paper1__QP.pdf", ms: "papers/9709/Infinity_Set_A__9709_Paper1__Mark_Scheme.pdf" }, { title: "Infinity Set B", topics: "Series and binomial expansion · Functions and quadratics · Coordinate geometry and circles · Circular measure and trigonometry · Differentiation and optimisation · Integration", marks: 75, qp: "papers/9709/Infinity_Set_B__9709_Paper1__QP.pdf", ms: "papers/9709/Infinity_Set_B__9709_Paper1__Mark_Scheme.pdf" }],
        bonus: []
      },
      {
        name: "Paper 5 — Probability & Statistics 1",
        meta: "Calculator · 1 hour 15 minutes · 50 marks",
        note: "Representation, permutations, probability, distributions.",
        sample: [{ title: "Infinity Set A", topics: "Representation of data · Permutations and combinations · Probability · Discrete random variables · Binomial and geometric distributions · Normal distribution", marks: 50, qp: "papers/9709/Infinity_Set_A__9709_Paper5__QP.pdf", ms: "papers/9709/Infinity_Set_A__9709_Paper5__Mark_Scheme.pdf" }, { title: "Infinity Set B", topics: "Representation of data · Probability · Discrete random variables · Binomial distribution · Permutations and combinations · Normal distribution", marks: 50, qp: "papers/9709/Infinity_Set_B__9709_Paper5__QP.pdf", ms: "papers/9709/Infinity_Set_B__9709_Paper5__Mark_Scheme.pdf" }],
        bonus: []
      }
    ]
  },
  {
    id: "alevel-9709-a2",
    course: "A-Level Mathematics — A2",
    code: "Cambridge 9709 · A Level",
    board: "cambridge",
    tab: { code: "9709 A2", name: "A Level" },
    topicMeta: "Calculator · 1 hour · 50 marks each",
    topicSheets: [
      { group: "Pure 3", title: "Algebra", topics: "Modulus equations and inequalities · Graphs of y = |ax + b| · Polynomial division · Factor and remainder theorems · Partial fractions · Binomial expansion for rational n", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P3__Algebra__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P3__Algebra__Mark_Scheme.pdf" },
      { group: "Pure 3", title: "Complex numbers", topics: "Arithmetic and conjugates · Modulus, argument and exponential form · Square roots · Roots of polynomials · Argand diagrams · Loci and regions", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P3__Complex_numbers__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P3__Complex_numbers__Mark_Scheme.pdf" },
      { group: "Pure 3", title: "Differential equations", topics: "Separating the variables · General and particular solutions · Forming equations from a context · Partial fractions and by parts in solutions · Interpreting solutions", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P3__Differential_equations__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P3__Differential_equations__Mark_Scheme.pdf" },
      { group: "Pure 3", title: "Differentiation", topics: "Product and quotient rules · Chain rule with e^x, ln x and trigonometric functions · Derivative of tan⁻¹ x · Implicit differentiation · Parametric differentiation · Stationary points, tangents and normals", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P3__Differentiation__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P3__Differentiation__Mark_Scheme.pdf" },
      { group: "Pure 3", title: "Integration", topics: "Exponential, logarithmic and inverse tangent integrals · Trigonometric identities · Integrals of the form k f′(x)/f(x) · Substitution · Integration by parts · Partial fractions · Areas under and between curves", marks: 86, chip: "15 questions · 86 marks", qp: "papers/9709/Infinity_Topic__9709_P3__Integration__QP.pdf?v=2", ms: "papers/9709/Infinity_Topic__9709_P3__Integration__Mark_Scheme.pdf?v=2" },
      { group: "Pure 3", title: "Logarithmic and exponential functions", topics: "Laws of logarithms · Exponential equations and inequalities · e and ln · Graphs of y = e^(kx) · Linearising y = kx^n and y = ka^x", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P3__Logarithms_and_exponential_functions__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P3__Logarithms_and_exponential_functions__Mark_Scheme.pdf" },
      { group: "Pure 3", title: "Numerical solution of equations", topics: "Locating roots by change of sign · Sketching graphs to show roots · Iterative formulae x = F(x) · Convergence and failure to converge · Roots to a given accuracy", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P3__Numerical_solution_of_equations__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P3__Numerical_solution_of_equations__Mark_Scheme.pdf" },
      { group: "Pure 3", title: "Trigonometry", topics: "Secant, cosecant and cotangent · Compound angle formulae · Double angle formulae · R cos(θ − α) form · Proving identities · Solving trigonometric equations", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P3__Trigonometry__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P3__Trigonometry__Mark_Scheme.pdf" },
      { group: "Pure 3", title: "Vectors", topics: "Vector equation of a line · Intersecting, parallel and skew lines · Angle between two lines · Foot of the perpendicular · Perpendicular distance · Vectors in a cuboid and a pyramid", marks: 50, qp: "papers/9709/Infinity_Topic__9709_P3__Vectors__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_P3__Vectors__Mark_Scheme.pdf" },
      { group: "Mechanics", title: "Energy, work and power", topics: "Work done by a force · Kinetic and potential energy · Work–energy principle · Conservation of energy · Power and driving force · Motion on hills against resistance", marks: 50, qp: "papers/9709/Infinity_Topic__9709_M1__Energy_work_and_power__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_M1__Energy_work_and_power__Mark_Scheme.pdf" },
      { group: "Mechanics", title: "Forces and equilibrium", topics: "Resolving forces · Resultant of coplanar forces · Equilibrium of a particle · Friction and limiting friction · Particles on rough inclined planes", marks: 50, qp: "papers/9709/Infinity_Topic__9709_M1__Forces_and_equilibrium__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_M1__Forces_and_equilibrium__Mark_Scheme.pdf" },
      { group: "Mechanics", title: "Kinematics", topics: "Displacement, velocity and acceleration · Constant acceleration (suvat) · Vertical motion under gravity · Velocity–time graphs · Variable acceleration using calculus", marks: 50, qp: "papers/9709/Infinity_Topic__9709_M1__Kinematics__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_M1__Kinematics__Mark_Scheme.pdf" },
      { group: "Mechanics", title: "Momentum", topics: "Linear momentum · Conservation of momentum · Coalescing particles · Changes of direction · Loss of kinetic energy · Collisions with suvat and friction", marks: 50, qp: "papers/9709/Infinity_Topic__9709_M1__Momentum__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_M1__Momentum__Mark_Scheme.pdf" },
      { group: "Mechanics", title: "Newton\'s laws of motion", topics: "Newton's second law · Motion on rough surfaces · Lifts · Inclined planes · Connected particles and pulleys · Tow-bars", marks: 50, qp: "papers/9709/Infinity_Topic__9709_M1__Newtons_laws_of_motion__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_M1__Newtons_laws_of_motion__Mark_Scheme.pdf" },
      { group: "Statistics 2", title: "Continuous random variables", topics: "Probability density functions · Finding k · Probabilities by integration · Mean and variance · Median and percentiles · Sketching a pdf · Infinite domains", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S2__Continuous_random_variables__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S2__Continuous_random_variables__Mark_Scheme.pdf" },
      { group: "Statistics 2", title: "Hypothesis tests", topics: "Tests for a population mean · Binomial tests · Poisson tests · Critical regions · Normal approximations in tests · Type I and Type II errors", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S2__Hypothesis_tests__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S2__Hypothesis_tests__Mark_Scheme.pdf" },
      { group: "Statistics 2", title: "Linear combinations of random variables", topics: "E and Var of aX + b · E and Var of aX + bY · Sums of independent Poisson variables · Sums of independent normal variables · Comparing two variables · Sum of n observations vs nX", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S2__Linear_combinations_of_random_variables__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S2__Linear_combinations_of_random_variables__Mark_Scheme.pdf" },
      { group: "Statistics 2", title: "Sampling and estimation", topics: "Random sampling · Distribution of the sample mean · Central limit theorem · Unbiased estimates · Confidence intervals for a mean · Confidence intervals for a proportion", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S2__Sampling_and_estimation__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S2__Sampling_and_estimation__Mark_Scheme.pdf" },
      { group: "Statistics 2", title: "The Poisson distribution", topics: "Poisson probabilities · Mean and variance · Sums of independent Poisson variables · Poisson approximation to the binomial · Normal approximation with continuity correction", marks: 50, qp: "papers/9709/Infinity_Topic__9709_S2__The_Poisson_distribution__QP.pdf", ms: "papers/9709/Infinity_Topic__9709_S2__The_Poisson_distribution__Mark_Scheme.pdf" }
    ],
    booklets: [
      { title: "Formula booklet — Pure 3", desc: "", href: "papers/9709/Infinity_9709_Formula_Booklet_Pure_3.pdf" },
      { title: "Formula booklet — Mechanics", desc: "", href: "papers/9709/Infinity_9709_Formula_Booklet_Mechanics.pdf" },
      { title: "Formula booklet — Statistics 2", desc: "", href: "papers/9709/Infinity_9709_Formula_Booklet_Statistics_2.pdf" }
    ],
    papers: [
      {
        name: "Paper 3 — Pure Mathematics 3",
        meta: "Calculator · 1 hour 50 minutes · 75 marks",
        note: "Algebra, trigonometry, differential equations, vectors.",
        sample: [{ title: "Infinity Set A", topics: "Algebra and logarithms · Trigonometry · Differentiation and integration · Numerical methods · Differential equations · Vectors and complex numbers", marks: 75, qp: "papers/9709/Infinity_Set_A__9709_Paper3__QP.pdf", ms: "papers/9709/Infinity_Set_A__9709_Paper3__Mark_Scheme.pdf" }, { title: "Infinity Set B", topics: "Algebra and series · Trigonometry · Differentiation and integration · Numerical methods · Differential equations · Vectors and complex numbers", marks: 75, qp: "papers/9709/Infinity_Set_B__9709_Paper3__QP.pdf", ms: "papers/9709/Infinity_Set_B__9709_Paper3__Mark_Scheme.pdf" }],
        bonus: []
      },
      {
        name: "Paper 6 — Probability & Statistics 2",
        meta: "Calculator · 1 hour 15 minutes · 50 marks",
        note: "Poisson, sampling, hypothesis testing.",
        sample: [{ title: "Infinity Set A", topics: "Poisson distribution and approximations · Linear combinations of random variables · Continuous random variables · Sampling and estimation · Hypothesis tests and errors", marks: 50, qp: "papers/9709/Infinity_Set_A__9709_Paper6__QP.pdf", ms: "papers/9709/Infinity_Set_A__9709_Paper6__Mark_Scheme.pdf" }, { title: "Infinity Set B", topics: "Sampling and the Central Limit theorem · Confidence intervals for a mean · Sums of Poisson variables · Linear combinations of random variables · Continuous random variables · Hypothesis tests and errors", marks: 50, qp: "papers/9709/Infinity_Set_B__9709_Paper6__QP.pdf", ms: "papers/9709/Infinity_Set_B__9709_Paper6__Mark_Scheme.pdf" }],
        bonus: []
      },
      {
        name: "Paper 4 — Mechanics",
        meta: "Calculator · 1 hour 15 minutes · 50 marks",
        note: "Forces, kinematics, momentum, energy.",
        sample: [{ title: "Infinity Set A", topics: "Momentum · Forces and equilibrium · Kinematics and velocity–time graphs · Work, energy and power · Connected particles · Variable acceleration", marks: 50, qp: "papers/9709/Infinity_Set_A__9709_Paper4__QP.pdf", ms: "papers/9709/Infinity_Set_A__9709_Paper4__Mark_Scheme.pdf" }, { title: "Infinity Set B", topics: "Friction and work done · Resultant of coplanar forces · Momentum and coalescence · Newton's laws and connected particles · Work–energy principle · Variable acceleration", marks: 50, qp: "papers/9709/Infinity_Set_B__9709_Paper4__QP.pdf", ms: "papers/9709/Infinity_Set_B__9709_Paper4__Mark_Scheme.pdf" }],
        bonus: []
      }
    ]
  },
  ...["AA HL", "AA SL", "AI HL", "AI SL"].map(c => {
    const aa = c.startsWith("AA"), hl = c.endsWith("HL");
    const ex = (IB_EXTRAS["ib-" + c.replace(" ", "-").toLowerCase()] || {}).papers || {};
    const pp = n => ex[n] ? { meta: ex[n].meta, sample: [ex[n].set].concat(ex[n].setB ? [ex[n].setB] : []) } : null;
    const papers = [
      { name: "Paper 1", meta: (pp(1) || {}).meta || (aa ? "Non-calculator" : "Calculator"), note: "", sample: (pp(1) || {}).sample || [], bonus: [] },
      { name: "Paper 2", meta: (pp(2) || {}).meta || "Calculator", note: "", sample: (pp(2) || {}).sample || [], bonus: [] }
    ];
    if (hl) papers.push({ name: "Paper 3", meta: "HL only · " + ((pp(3) || {}).meta || "Calculator"), note: "Extended problem solving.", sample: (pp(3) || {}).sample || [], bonus: [] });
    return {
      id: "ib-" + c.replace(" ", "-").toLowerCase(),
      course: "IB Mathematics " + c,
      code: (aa ? "Analysis & Approaches" : "Applications & Interpretation") + " · " + (hl ? "Higher Level" : "Standard Level"),
      board: "ib",
      tab: { code: c, name: (aa ? "Analysis" : "Applications") + (hl ? " · HL" : " · SL") },
      booklets: [{ title: "Formula booklet — " + c, desc: "", href: (IB_EXTRAS["ib-" + c.replace(" ", "-").toLowerCase()] || {}).booklet || "" }],
      topicSheets: (IB_EXTRAS["ib-" + c.replace(" ", "-").toLowerCase()] || {}).sheets || [],
      topicMeta: "20+ questions each · the whole topic",
      papers
    };
  })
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

function boardCourses(boardId) { return CATALOG.filter(c => c.board === boardId); }

function boardSheetCount(boardId) {
  return boardCourses(boardId).reduce((n, c) => n + ((c.topicSheets || []).length), 0);
}

function boardLiveCount(boardId) {
  return boardCourses(boardId).reduce((n, c) => n + courseLiveCount(c), 0);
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

function laneHTML(label, items, advanced, hideWhenEmpty) {
  if (!items || items.length === 0) {
    if (hideWhenEmpty) return "";
    return `<div class="set-lane">
        <div class="lane-label${advanced ? " adv" : ""}">${label}</div>
        <p class="lane-empty">New sets are being added — check back soon.</p>
      </div>`;
  }
  const cards = items.map(i => cardHTML(i, advanced)).join("");
  return `<div class="set-lane">
      <div class="lane-label${advanced ? " adv" : ""}">${label}</div>
      <div class="card-stack">${cards}</div>
    </div>`;
}

function bookletsHTML(booklets) {
  if (!booklets || booklets.length === 0) return "";
  const cards = booklets.map(b => {
    const live = b.href && b.href.length > 0;
    return `
      <div class="paper-card resource-card${live ? "" : " is-soon"}">
        <div class="card-top"><h4>${b.title}</h4></div>
        <p class="card-topics">${b.desc || ""}</p>
        <div class="card-actions">
          ${live
            ? `<a class="dl-btn" href="${b.href}" target="_blank" rel="noopener" download>Download</a>`
            : `<span class="soon">Coming soon</span>`}
        </div>
      </div>`;
  }).join("");
  return `<div class="paper-panel booklets-panel">
      <div class="paper-head">
        <span class="step-mark" aria-hidden="true">1</span>
        <h3>Formula booklets</h3>
        <span class="paper-note">Our own booklets, to keep open while you practise.</span>
      </div>
      <div class="card-grid">${cards}</div>
    </div>`;
}

function paperHTML(p, step) {
  return `
    <div class="paper-panel">
      <div class="paper-head">
        <span class="step-mark" aria-hidden="true">${step || 2}</span>
        <h3>${p.name}</h3>
        ${p.meta ? `<span class="paper-meta">${p.meta}</span>` : ""}
        ${p.note ? `<span class="paper-note">${p.note}</span>` : ""}
      </div>
      ${laneHTML("Infinity sets", p.sample, false)}
    </div>`;
}

function bonusHTML(papers) {
  const withBonus = (papers || []).filter(p => p.bonus && p.bonus.length);
  if (withBonus.length === 0) return "";
  const cols = withBonus.map(p => `
      <div class="bonus-col">
        <div class="bonus-col-head">
          <h4>${p.name}</h4>
          ${p.meta ? `<span class="paper-meta">${p.meta}</span>` : ""}
        </div>
        <div class="card-stack">${p.bonus.map(i => cardHTML(i, true)).join("")}</div>
      </div>`).join("");
  return `<div class="bonus-banner">
      <div class="bonus-intro">
        <span class="bonus-eyebrow">Bonus papers · Advanced</span>
        <h3>Going the extra mile</h3>
        <p>For students who want the A* settled before they walk into the exam hall. Original questions, set a notch above the real paper and written around where recent exams are heading.</p>
      </div>
      <div class="bonus-cols">${cols}</div>
    </div>`;
}

function papersHTML(papers, step) {
  // the first two papers sit side by side; any others pair up below
  let html = "";
  for (let i = 0; i < papers.length; i += 2) {
    html += `<div class="paper-pair">${papers.slice(i, i + 2).map(p => paperHTML(p, step)).join("")}</div>`;
  }
  return html;
}

function topicCardHTML(s) {
  const chip = s.chip ? `<span class="marks-chip">${s.chip}</span>` : s.questions ? `<span class="marks-chip">${s.questions} questions</span>` : s.marks ? `<span class="marks-chip">${s.marks} marks</span>` : "";
  return `
      <div class="paper-card topic-card">
        <div class="card-top"><h4>${s.title}</h4>${chip}</div>
        <p class="card-topics">${s.topics || ""}</p>
        <div class="card-actions">
          <a class="dl-btn" href="${s.qp}" target="_blank" rel="noopener" download>Download</a>
          ${s.ms ? `<a class="ms-btn" href="${s.ms}" target="_blank" rel="noopener" download>Mark scheme</a>` : ""}
        </div>
      </div>`;
}

function topicSheetsHTML(sheets, step, meta) {
  let body;
  if (!sheets || sheets.length === 0) {
    body = `<p class="lane-empty">Topic sheets are being added — check back soon.</p>`;
  } else {
    let options = "", open = null;
    sheets.forEach((s, i) => {
      if (s.group && s.group !== open) {
        if (open) options += `</optgroup>`;
        options += `<optgroup label="${s.group}">`;
        open = s.group;
      }
      options += `<option value="${i}">${s.title}</option>`;
    });
    if (open) options += `</optgroup>`;
    body = `<div class="topic-picker">
        <label class="topic-select-label" for="topic-select">Choose a topic</label>
        <div class="topic-select-wrap">
          <select id="topic-select" class="topic-select">${options}</select>
        </div>
        <span class="topic-count">${sheets.length} topics</span>
      </div>
      <div class="topic-result" aria-live="polite">${topicCardHTML(sheets[0])}</div>`;
  }
  return `<div class="paper-panel topic-sheets-panel">
      <div class="paper-head">
        <span class="step-mark" aria-hidden="true">${step || 3}</span>
        <h3>Topic-wise sets</h3>
        ${sheets && sheets.length ? `<span class="paper-meta">${meta || "Calculator · 45–50 marks each"}</span>` : ""}
      </div>
      ${body}
    </div>`;
}

function chapterHTML(course, step) {
  const sheets = IB_CHAPTERS[course.id];
  if (!sheets || !sheets.length) return "";
  let options = "", open = null;
  sheets.forEach((s, i) => {
    if (s.group !== open) {
      if (open) options += `</optgroup>`;
      options += `<optgroup label="${s.group}">`;
      open = s.group;
    }
    options += `<option value="${i}">${s.title}</option>`;
  });
  if (open) options += `</optgroup>`;
  return `<div class="paper-panel topic-sheets-panel chapter-panel">
      <div class="paper-head">
        <span class="step-mark" aria-hidden="true">${step}</span>
        <h3>Chapter-wise sets</h3>
        <span class="paper-meta">8–10 questions each · key facts first</span>
      </div>
      <div class="topic-picker">
        <label class="topic-select-label" for="ch-select">Choose a chapter</label>
        <div class="topic-select-wrap">
          <select id="ch-select" class="topic-select ch-select">${options}</select>
        </div>
        <span class="topic-count">${sheets.length} chapters</span>
      </div>
      <div class="topic-result ch-result" aria-live="polite">${topicCardHTML(sheets[0])}</div>
    </div>`;
}

function noncalcHTML(course, step) {
  const nc = NONCALC[course.id];
  if (!nc || !nc.sheets.length) return "";
  const sheets = nc.sheets;
  let options = "", open = null;
  sheets.forEach((s, i) => {
    if (s.group && s.group !== open) {
      if (open) options += `</optgroup>`;
      options += `<optgroup label="${s.group}">`;
      open = s.group;
    }
    options += `<option value="${i}">${s.title}</option>`;
  });
  if (open) options += `</optgroup>`;
  return `<div class="paper-panel topic-sheets-panel noncalc-panel">
      <div class="paper-head">
        <span class="step-mark" aria-hidden="true">${step}</span>
        <h3>Non-calculator sets</h3>
        <span class="paper-meta">No calculator · 1 hour · 50 marks each</span>
      </div>
      <p class="noncalc-note"><span class="nc-badge">No calculator</span> Practice for ${nc.paper}: every question on these sheets is done without a calculator.</p>
      <div class="topic-picker">
        <label class="topic-select-label" for="nc-select">Choose a sheet</label>
        <div class="topic-select-wrap">
          <select id="nc-select" class="topic-select nc-select">${options}</select>
        </div>
        <span class="topic-count">${sheets.length} sheets</span>
      </div>
      <div class="topic-result nc-result" aria-live="polite">${topicCardHTML(sheets[0])}</div>
    </div>`;
}

function panelHTML(course) {
  const liveCount = courseLiveCount(course);
  const status = liveCount > 0
    ? `<span class="panel-status ready">${liveCount} paper${liveCount > 1 ? "s" : ""} ready to download</span>`
    : (course.topicSheets && course.topicSheets.length)
      ? `<span class="panel-status ready">${course.topicSheets.length} topic sheets ready to download</span>`
      : `<span class="panel-status">New sets coming soon</span>`;

  // order: formula booklets, then the topic-wise material (topic-wise,
  // chapter-wise and non-calculator sets), then the papers and bonus sets
  let step = 2;
  const topics = topicSheetsHTML(course.topicSheets, step++, course.topicMeta);
  const chapters = chapterHTML(course, step);
  if (chapters) step++;
  const noncalc = noncalcHTML(course, step);
  if (noncalc) step++;

  return `<div class="course-panel active" id="${course.id}-panel" role="tabpanel" aria-labelledby="${course.id}-tab">
      <div class="panel-head">
        <h2>${course.course}</h2>
        <span class="course-code">${course.code}</span>
        ${status}
      </div>
      ${bookletsHTML(course.booklets)}
      ${topics}
      ${chapters}
      ${noncalc}
      ${papersHTML(course.papers, step)}
      ${bonusHTML(course.papers)}
    </div>`;
}

function renderCatalogue() {
  const root = document.getElementById("catalogue");
  if (!root) return;

  // default: the first course with live papers (else the first course)
  let first = CATALOG.find(c => courseLiveCount(c) > 0) || CATALOG[0];
  let boardId = first.board;
  let courseId = first.id;

  root.innerHTML = `
    <div class="board-tabs" role="tablist" aria-label="Choose an exam board"></div>
    <div class="course-tabs" role="tablist" aria-label="Choose a course"></div>
    <div class="course-stage"></div>`;

  const boardRow = root.querySelector(".board-tabs");
  const courseRow = root.querySelector(".course-tabs");
  const stage = root.querySelector(".course-stage");

  function draw() {
    boardRow.innerHTML = BOARDS.map(b => {
      const on = b.id === boardId;
      const n = boardLiveCount(b.id);
      const count = boardCourses(b.id).length;
      return `<button class="board-tab${on ? " active" : ""}" type="button" role="tab"
          data-board="${b.id}" aria-selected="${on}">
          <span class="board-name">${b.name}</span>
          <span class="board-sub">${b.sub}</span>
          <span class="board-count">${count} courses · ${n > 0 ? n + " papers ready" : (boardSheetCount(b.id) > 0 ? boardSheetCount(b.id) + " topic sheets ready" : "coming soon")}</span>
        </button>`;
    }).join("");

    courseRow.innerHTML = boardCourses(boardId).map(c => {
      const on = c.id === courseId;
      const dot = courseLiveCount(c) > 0 || (c.topicSheets && c.topicSheets.length) ? `<span class="tab-dot" aria-hidden="true"></span>` : "";
      return `<button class="course-tab${on ? " active" : ""}" type="button" role="tab"
          id="${c.id}-tab" data-course="${c.id}" aria-selected="${on}" aria-controls="${c.id}-panel">
          <span class="tab-code">${c.tab.code}</span>
          <span class="tab-name">${c.tab.name}</span>
          ${dot}
        </button>`;
    }).join("");

    stage.innerHTML = panelHTML(CATALOG.find(c => c.id === courseId));
  }

  function arrowNav(e, selector, pick) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const list = Array.from(root.querySelectorAll(selector));
    const idx = list.indexOf(e.target.closest(selector));
    if (idx < 0) return;
    e.preventDefault();
    const next = e.key === "ArrowRight" ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
    pick(list[next]);
    const again = root.querySelectorAll(selector)[next];
    if (again) again.focus();
  }

  function pickBoard(btn) {
    if (btn.dataset.board === boardId) return;
    boardId = btn.dataset.board;
    const courses = boardCourses(boardId);
    courseId = (courses.find(c => courseLiveCount(c) > 0) || courses[0]).id;
    draw();
  }

  function pickCourse(btn) {
    courseId = btn.dataset.course;
    draw();
  }

  boardRow.addEventListener("click", e => {
    const t = e.target.closest(".board-tab");
    if (t) pickBoard(t);
  });
  courseRow.addEventListener("click", e => {
    const t = e.target.closest(".course-tab");
    if (t) pickCourse(t);
  });
  stage.addEventListener("change", e => {
    if (e.target.matches(".nc-select")) {
      const nc = NONCALC[courseId];
      const s = nc ? nc.sheets[+e.target.value] : null;
      const o = stage.querySelector(".nc-result");
      if (s && o) o.innerHTML = topicCardHTML(s);
      return;
    }
    if (e.target.matches(".ch-select")) {
      const list = IB_CHAPTERS[courseId];
      const s = list ? list[+e.target.value] : null;
      const o = stage.querySelector(".ch-result");
      if (s && o) o.innerHTML = topicCardHTML(s);
      return;
    }
    if (!e.target.matches(".topic-select")) return;
    const course = CATALOG.find(c => c.id === courseId);
    const sheet = course && course.topicSheets ? course.topicSheets[+e.target.value] : null;
    const out = stage.querySelector(".topic-result:not(.nc-result):not(.ch-result)");
    if (sheet && out) out.innerHTML = topicCardHTML(sheet);
  });
  boardRow.addEventListener("keydown", e => arrowNav(e, ".board-tab", pickBoard));
  courseRow.addEventListener("keydown", e => arrowNav(e, ".course-tab", pickCourse));

  draw();
}

document.addEventListener("DOMContentLoaded", renderCatalogue);
