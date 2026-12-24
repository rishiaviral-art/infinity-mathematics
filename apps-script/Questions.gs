/**
 * Original, randomly generated practice questions. No exam-board material.
 * Each generator returns {text, marks, answer, show, solution[]}.
 * answer: {kind:'num'|'set'|'list'|'text', v, tol}
 */
var COURSES = {
  ig0580: 'IGCSE Mathematics (0580)',
  add0606: 'IGCSE Additional Mathematics (0606)',
  int0607: 'IGCSE International Mathematics (0607)',
  al9709: 'AS & A Level Mathematics (9709)',
  ibaa: 'IB Analysis & Approaches',
  ibai: 'IB Applications & Interpretation'
};

function ri_(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function pick_(a) { return a[ri_(0, a.length - 1)]; }
function nz_(a, b) { var x = 0; while (x === 0) x = ri_(a, b); return x; }
function sup_(n) {
  var m = {'-': '⁻', '/': 'ᐟ', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'};
  return String(n).split('').map(function (c) { return m[c] === undefined ? c : m[c]; }).join('');
}
/** Signed term of a polynomial: term_(-3, 'x') gives " − 3x". */
function term_(c, v, first) {
  if (c === 0) return '';
  var a = Math.abs(c), body = (a === 1 && v) ? v : a + v;
  if (first) return (c < 0 ? '−' : '') + body;
  return (c < 0 ? ' − ' : ' + ') + body;
}
function gcd_(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function frac_(n, d) {
  var g = gcd_(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; }
  return d === 1 ? String(n) : n + '/' + d;
}
function exact_(v, show) { return {answer: {kind: 'num', v: v, tol: 1e-9}, show: show === undefined ? String(v) : show}; }
/** Accepts anything that agrees with the value to 3 significant figures. */
function sf3_(v) {
  var tol = v === 0 ? 1e-9 : 0.5 * Math.pow(10, Math.floor(Math.log(Math.abs(v)) / Math.LN10) - 2) + 1e-12;
  return {answer: {kind: 'num', v: v, tol: tol}, show: String(Number(v.toPrecision(3)))};
}
function q_(text, marks, ans, solution) {
  return {text: text, marks: marks, answer: ans.answer, show: ans.show, solution: solution};
}
var DEG = Math.PI / 180;

var TOPICS = {
  percentages: {name: 'Percentages', courses: ['ig0580', 'int0607', 'ibai'], make: function () {
    var p = pick_([5, 10, 15, 20, 25, 30, 40]), orig = ri_(4, 60) * 20, up = Math.random() < 0.5;
    var mult = (100 + (up ? p : -p)) / 100, now = orig * (100 + (up ? p : -p)) / 100;
    return q_('After a ' + p + '% ' + (up ? 'increase' : 'decrease') + ', the price of an item is ' + now + '. Find the original price.', 2,
      exact_(orig), ['Multiplier = ' + mult, 'Original = ' + now + ' ÷ ' + mult + ' = ' + orig]);
  }},
  interest: {name: 'Compound interest', courses: ['ig0580', 'int0607', 'ibaa', 'ibai'], make: function () {
    var P = ri_(2, 40) * 500, r = ri_(2, 9), n = ri_(3, 8);
    var v = Math.round(P * Math.pow(1 + r / 100, n) * 100) / 100;
    return q_(P + ' is invested at ' + r + '% per year compound interest. Find its value after ' + n + ' years, to 2 decimal places.', 3,
      {answer: {kind: 'num', v: v, tol: 0.0051}, show: v.toFixed(2)},
      ['Value = ' + P + ' × ' + (100 + r) / 100 + sup_(n), '= ' + v.toFixed(2)]);
  }},
  ratio: {name: 'Ratio', courses: ['ig0580', 'int0607'], make: function () {
    var a = ri_(2, 5), b = a + ri_(1, 4), c = b + ri_(1, 4), k = ri_(4, 25);
    return q_('A sum is shared in the ratio ' + a + ' : ' + b + ' : ' + c + '. The largest share is ' + (c * k) + '. Find the total sum.', 2,
      exact_((a + b + c) * k), ['One part = ' + (c * k) + ' ÷ ' + c + ' = ' + k, 'Total = ' + (a + b + c) + ' × ' + k + ' = ' + (a + b + c) * k]);
  }},
  indices: {name: 'Indices', courses: ['ig0580', 'int0607', 'add0606'], make: function () {
    var base = ri_(2, 5), root = pick_([2, 3]), pow = ri_(1, 3), N = Math.pow(base, root), d = Math.pow(base, pow);
    return q_('Evaluate ' + N + sup_('-' + pow + '/' + root) + '. Give your answer as a fraction.', 2,
      exact_(1 / d, '1/' + d), ['The ' + (root === 2 ? 'square' : 'cube') + ' root of ' + N + ' is ' + base,
        'Raise to the power ' + pow + ' and take the reciprocal: 1/' + d]);
  }},
  linear: {name: 'Linear equations', courses: ['ig0580', 'int0607'], make: function () {
    var x = nz_(-9, 9), a = ri_(4, 9), c = ri_(2, a - 1), b = nz_(-12, 12), d = (a - c) * x + b;
    return q_('Solve ' + a + 'x' + term_(b, '') + ' = ' + c + 'x' + term_(d, '') + '.', 2,
      exact_(x, 'x = ' + x), [(a - c === 1 ? '' : a - c) + 'x = ' + (d - b), 'x = ' + x]);
  }},
  simultaneous: {name: 'Simultaneous equations', courses: ['ig0580', 'int0607', 'add0606'], make: function () {
    var x = nz_(-6, 6), y = nz_(-6, 6), a = ri_(2, 5), b = nz_(-5, 5), c = ri_(1, 4), d = nz_(-5, 5);
    while (a * d === b * c) d = nz_(-5, 5);
    var e = a * x + b * y, f = c * x + d * y;
    return q_('Solve ' + term_(a, 'x', true) + term_(b, 'y') + ' = ' + e + ' and ' + term_(c, 'x', true) + term_(d, 'y') + ' = ' + f + '. Give your answer as x, y.', 3,
      {answer: {kind: 'list', v: [x, y], tol: 1e-9}, show: x + ', ' + y},
      ['Eliminate one variable, then substitute back', 'x = ' + x + ', y = ' + y]);
  }},
  quadratics: {name: 'Quadratic equations', courses: ['ig0580', 'int0607', 'add0606', 'al9709', 'ibaa', 'ibai'], make: function () {
    var p = nz_(-9, 9), r = nz_(-9, 9); while (r === p) r = nz_(-9, 9);
    return q_('Solve x²' + term_(-(p + r), 'x') + term_(p * r, '') + ' = 0. Give both solutions.', 3,
      {answer: {kind: 'set', v: [p, r], tol: 1e-9}, show: p + ', ' + r},
      ['(x' + term_(-p, '') + ')(x' + term_(-r, '') + ') = 0', 'x = ' + p + ' or x = ' + r]);
  }},
  discriminant: {name: 'Discriminant', courses: ['add0606', 'al9709', 'ibaa'], make: function () {
    var m = ri_(2, 9), a = pick_([1, 4, 9]), k = 2 * m * Math.sqrt(a);
    return q_('The equation ' + term_(a, 'x²', true) + ' + kx + ' + m * m + ' = 0 has equal roots. Find the possible values of k.', 3,
      {answer: {kind: 'set', v: [k, -k], tol: 1e-9}, show: '±' + k},
      ['Equal roots: b² − 4ac = 0', 'k² = 4 × ' + a + ' × ' + m * m, 'k = ±' + k]);
  }},
  nthterm: {name: 'Arithmetic sequences', courses: ['ig0580', 'int0607', 'al9709', 'ibaa', 'ibai'], make: function () {
    var a = nz_(-10, 20), d = nz_(-6, 9), n = ri_(15, 40), S = n * (2 * a + (n - 1) * d) / 2;
    return q_('An arithmetic sequence begins ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', … Find the sum of the first ' + n + ' terms.', 3,
      exact_(S), ['a = ' + a + ', d = ' + d, 'S = n/2 × (2a + (n − 1)d) = ' + S]);
  }},
  geometric: {name: 'Geometric series', courses: ['al9709', 'ibaa', 'ibai'], make: function () {
    var den = pick_([2, 3, 4, 5]), num = ri_(1, den - 1), a = ri_(2, 12) * den, S = a * den / (den - num);
    return q_('A geometric series has first term ' + a + ' and common ratio ' + frac_(num, den) + '. Find its sum to infinity.', 2,
      exact_(S, frac_(a * den, den - num)), ['S = a / (1 − r), valid since |r| < 1', 'S = ' + frac_(a * den, den - num)]);
  }},
  logs: {name: 'Logarithms', courses: ['add0606', 'al9709', 'ibaa'], make: function () {
    var b = pick_([2, 3, 4, 5]), n = ri_(2, 4), c = nz_(-9, 9), x = Math.pow(b, n) - c;
    return q_('Solve log to base ' + b + ' of (x' + term_(c, '') + ') = ' + n + '.', 2,
      exact_(x, 'x = ' + x), ['x' + term_(c, '') + ' = ' + b + sup_(n) + ' = ' + Math.pow(b, n), 'x = ' + x]);
  }},
  binomial: {name: 'Binomial expansion', courses: ['add0606', 'al9709', 'ibaa'], make: function () {
    var n = ri_(5, 9), r = ri_(2, 4), a = ri_(1, 3), b = nz_(-3, 3), C = 1;
    for (var i = 1; i <= r; i++) C = C * (n - i + 1) / i;
    var co = C * Math.pow(a, n - r) * Math.pow(b, r);
    return q_('Find the coefficient of x' + sup_(r) + ' in the expansion of (' + a + term_(b, 'x') + ')' + sup_(n) + '.', 3,
      exact_(co), ['Term: C(' + n + ', ' + r + ') × ' + a + sup_(n - r) + ' × (' + term_(b, 'x', true) + ')' + sup_(r), 'Coefficient = ' + co]);
  }},
  coordinates: {name: 'Coordinate geometry', courses: ['ig0580', 'int0607', 'add0606', 'al9709', 'ibaa', 'ibai'], make: function () {
    var x1 = ri_(-8, 8), y1 = ri_(-8, 8), dx = nz_(-9, 9), dy = nz_(-9, 9);
    var A = '(' + x1 + ', ' + y1 + ')', B = '(' + (x1 + dx) + ', ' + (y1 + dy) + ')';
    if (Math.random() < 0.5) {
      return q_('Find the gradient of the line perpendicular to the line joining ' + A + ' and ' + B + '.', 2,
        exact_(-dx / dy, frac_(-dx, dy)), ['Gradient of AB = ' + frac_(dy, dx), 'Perpendicular gradient = ' + frac_(-dx, dy)]);
    }
    var L = Math.sqrt(dx * dx + dy * dy);
    return q_('Find the distance between ' + A + ' and ' + B + ', to 3 significant figures.', 2,
      sf3_(L), ['√(' + dx * dx + ' + ' + dy * dy + ') = ' + Number(L.toPrecision(3))]);
  }},
  trigonometry: {name: 'Right-angled trigonometry', courses: ['ig0580', 'int0607', 'ibai'], make: function () {
    var h = ri_(6, 30), t = ri_(25, 65), x = h * Math.sin(t * DEG);
    return q_('A right-angled triangle has hypotenuse ' + h + ' cm and an angle of ' + t + '°. Find the side opposite that angle, to 3 significant figures.', 2,
      sf3_(x), ['x = ' + h + ' sin ' + t + '°', '= ' + Number(x.toPrecision(3)) + ' cm']);
  }},
  cosinerule: {name: 'Cosine rule', courses: ['ig0580', 'int0607', 'ibaa', 'ibai'], make: function () {
    var b = ri_(5, 15), c = ri_(5, 15), A = ri_(35, 140), a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A * DEG));
    return q_('In triangle ABC, AB = ' + c + ' cm, AC = ' + b + ' cm and angle A = ' + A + '°. Find BC to 3 significant figures.', 3,
      sf3_(a), ['BC² = ' + b + '² + ' + c + '² − 2 × ' + b + ' × ' + c + ' × cos ' + A + '°', 'BC = ' + Number(a.toPrecision(3)) + ' cm']);
  }},
  sectors: {name: 'Radians, arcs and sectors', courses: ['add0606', 'al9709', 'ibaa', 'ibai'], make: function () {
    var r = ri_(4, 15), th = ri_(5, 25) / 10, per = Math.random() < 0.5, v = per ? r * th + 2 * r : 0.5 * r * r * th;
    return q_('A sector has radius ' + r + ' cm and angle ' + th + ' radians. Find its ' + (per ? 'perimeter' : 'area') + ', to 3 significant figures.', 2,
      sf3_(v), [per ? 'P = rθ + 2r' : 'A = ½r²θ', '= ' + Number(v.toPrecision(3))]);
  }},
  trigequations: {name: 'Trigonometric equations', courses: ['add0606', 'al9709', 'ibaa'], make: function () {
    var f = pick_(['sin', 'cos']), base = pick_([20, 25, 35, 40, 50, 55, 65, 70]);
    var k = f === 'sin' ? Math.sin(base * DEG) : Math.cos(base * DEG);
    var v = f === 'sin' ? [base, 180 - base] : [base, 360 - base];
    return q_('Solve ' + f + ' x = ' + k.toFixed(4) + ' for 0° ≤ x ≤ 360°. Give both solutions to the nearest degree.', 3,
      {answer: {kind: 'set', v: v, tol: 0.5}, show: v[0] + ', ' + v[1]},
      ['Principal value x = ' + base + '°', 'Second solution = ' + v[1] + '°']);
  }},
  gradient: {name: 'Differentiation', courses: ['add0606', 'int0607', 'al9709', 'ibaa', 'ibai'], make: function () {
    var a = nz_(-4, 4), b = nz_(-6, 6), c = nz_(-9, 9), p = nz_(-3, 3), g = 3 * a * p * p + 2 * b * p + c;
    return q_('Find the gradient of the curve y = ' + term_(a, 'x³', true) + term_(b, 'x²') + term_(c, 'x') + ' at x = ' + p + '.', 3,
      exact_(g), ['dy/dx = ' + term_(3 * a, 'x²', true) + term_(2 * b, 'x') + term_(c, ''), 'At x = ' + p + ': ' + g]);
  }},
  stationary: {name: 'Stationary points', courses: ['add0606', 'al9709', 'ibaa', 'ibai'], make: function () {
    var p = ri_(-5, 4), r = p + 2 * ri_(1, 3), B = -3 * (p + r) / 2, C = 3 * p * r;
    return q_('Find the x-coordinates of the stationary points of y = x³' + term_(B, 'x²') + term_(C, 'x') + '.', 4,
      {answer: {kind: 'set', v: [p, r], tol: 1e-9}, show: p + ', ' + r},
      ['dy/dx = 3x²' + term_(2 * B, 'x') + term_(C, '') + ' = 0', '3(x' + term_(-p, '') + ')(x' + term_(-r, '') + ') = 0', 'x = ' + p + ', ' + r]);
  }},
  integration: {name: 'Definite integrals', courses: ['add0606', 'al9709', 'ibaa', 'ibai'], make: function () {
    var a = ri_(1, 4), b = nz_(-6, 6), lo = ri_(0, 2), hi = lo + ri_(1, 3);
    var v = a * (hi * hi * hi - lo * lo * lo) + b * (hi - lo);
    return q_('Evaluate the integral of (' + 3 * a + 'x²' + term_(b, '') + ') with respect to x from ' + lo + ' to ' + hi + '.', 3,
      exact_(v), ['Antiderivative: ' + term_(a, 'x³', true) + term_(b, 'x'), 'Substitute the limits: ' + v]);
  }},
  mean: {name: 'Mean and averages', courses: ['ig0580', 'int0607', 'ibai'], make: function () {
    var n = ri_(5, 12), m = ri_(55, 90), m2 = m + nz_(-4, 4), x = m2 * (n + 1) - m * n;
    return q_('The mean of ' + n + ' numbers is ' + m + '. When one more number is included, the mean becomes ' + m2 + '. Find that number.', 3,
      exact_(x), ['Old total = ' + n * m, 'New total = ' + (n + 1) * m2, 'Number = ' + x]);
  }},
  probability: {name: 'Probability', courses: ['ig0580', 'int0607', 'al9709', 'ibaa', 'ibai'], make: function () {
    var r = ri_(3, 8), b = ri_(3, 8), t = r + b, num = 2 * r * b, den = t * (t - 1);
    return q_('A bag has ' + r + ' red and ' + b + ' blue counters. Two are taken at random without replacement. Find the probability that they are different colours. Give a fraction.', 3,
      exact_(num / den, frac_(num, den)), ['P(RB) + P(BR)', '= 2 × ' + r + '/' + t + ' × ' + b + '/' + (t - 1) + ' = ' + frac_(num, den)]);
  }},
  binomialdist: {name: 'Binomial distribution', courses: ['al9709', 'ibaa', 'ibai'], make: function () {
    var n = ri_(6, 14), p = pick_([0.2, 0.25, 0.3, 0.4, 0.6]), k = ri_(1, 4), C = 1;
    for (var i = 1; i <= k; i++) C = C * (n - i + 1) / i;
    var v = C * Math.pow(p, k) * Math.pow(1 - p, n - k);
    return q_('X ~ B(' + n + ', ' + p + '). Find P(X = ' + k + ') to 3 significant figures.', 2,
      sf3_(v), ['C(' + n + ', ' + k + ') × ' + p + sup_(k) + ' × ' + Number((1 - p).toFixed(2)) + sup_(n - k), '= ' + Number(v.toPrecision(3))]);
  }},
  vectors: {name: 'Vectors', courses: ['ig0580', 'int0607', 'add0606'], make: function () {
    var a = nz_(-7, 7), b = nz_(-7, 7), c = nz_(-7, 7), d = nz_(-7, 7), k = ri_(2, 4);
    var x = k * a - c, y = k * b - d, L = Math.sqrt(x * x + y * y);
    return q_('Vector p = (' + a + ', ' + b + ') and vector q = (' + c + ', ' + d + '). Find the magnitude of ' + k + 'p − q, to 3 significant figures.', 3,
      sf3_(L), [k + 'p − q = (' + x + ', ' + y + ')', 'Magnitude = ' + Number(L.toPrecision(3))]);
  }},
  volume: {name: 'Volume', courses: ['ig0580', 'int0607'], make: function () {
    var r = ri_(3, 12), h = ri_(5, 25), cone = Math.random() < 0.5, v = Math.PI * r * r * h / (cone ? 3 : 1);
    return q_('Find the volume of a ' + (cone ? 'cone' : 'cylinder') + ' of radius ' + r + ' cm and height ' + h + ' cm, to 3 significant figures.', 2,
      sf3_(v), [cone ? 'V = ⅓πr²h' : 'V = πr²h', '= ' + Number(v.toPrecision(3)) + ' cm³']);
  }}
};
