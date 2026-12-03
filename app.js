
const $ = id => document.getElementById(id);

function showPage(name) {
  document.querySelectorAll('.page').forEach(p =>
    p.classList.toggle('active', p.id === name)
  );

  document.querySelectorAll('.tab').forEach(t =>
    t.classList.toggle('active', t.dataset.page === name)
  );

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-page]').forEach(b =>
  b.addEventListener('click', () => showPage(b.dataset.page))
);

document.querySelectorAll('[data-go]').forEach(b =>
  b.addEventListener('click', () => showPage(b.dataset.go))
);

const num = id => {
  const v = parseFloat($(id).value);
  return Number.isFinite(v) ? v : null;
};

function flag(value, low, high) {
  if (value < low) return '<span class="flag low">LOW</span>';
  if (value > high) return '<span class="flag high">HIGH</span>';
  return '<span class="flag normal">IN RANGE*</span>';
}

$('calcBtn').addEventListener('click', () => {
  const hb = num('hb');
  const rbc = num('rbc');
  const hct = num('hct');
  const wbc = num('wbc');
  const plt = num('plt');

  if (hb === null || rbc === null || hct === null || rbc <= 0) {
    $('cbcResults').innerHTML =
      '<p class="low">Enter valid Hb, RBC and hematocrit values.</p>';
    return;
  }

  const mcv = num('mcv') ?? (hct * 10 / rbc);
  const mch = num('mch') ?? (hb * 10 / rbc);
  const mchc = num('mchc') ?? (hb * 100 / hct);

  const female = $('sex').value === 'female';

  const ranges = [
    ['Hemoglobin', hb, 'g/dL', female ? 12 : 13, female ? 16 : 17],
    ['MCV', mcv, 'fL', 80, 100],
    ['MCH', mch, 'pg', 27, 33],
    ['MCHC', mchc, 'g/dL', 32, 36],
    ['WBC', wbc, '×10⁹/L', 4, 11],
    ['Platelets', plt, '×10⁹/L', 150, 450]
  ];

  let html = '<div class="result-grid">';

  ranges.forEach(([name, val, unit, lo, hi]) => {
    if (val !== null) {
      html += `
        <div class="result">
          <small>${name}</small>
          <strong>${val.toFixed(1)}</strong> ${unit}
          <div>${flag(val, lo, hi)}</div>
        </div>`;
    }
  });

  html += '</div><p class="muted" style="font-size:12px">
    *Illustrative adult intervals only. Always use validated
    laboratory reference intervals.
  </p>';

  $('cbcResults').innerHTML = html;
});

$('clearBtn').addEventListener('click', () => {
  document.querySelectorAll('#cbc input').forEach(i => i.value = '');
  $('cbcResults').innerHTML =
    '<p class="muted">Your calculated results will appear here.</p>';
});

const questions = [
  {
    q: 'Which index represents average RBC volume?',
    a: ['MCH', 'MCV', 'MCHC', 'RDW'],
    c: 1,
    e: 'MCV means mean corpuscular volume.'
  },
  {
    q: 'Which component is responsible for primary hemostasis?',
    a: ['Neutrophils', 'RBCs', 'Platelets', 'Albumin'],
    c: 2,
    e: 'Platelets form the initial platelet plug.'
  },
  {
    q: 'Which stain is commonly used for blood films?',
    a: ['Gram stain', 'Leishman stain', 'India ink', 'AFB stain'],
    c: 1,
    e: 'Leishman stain is a Romanowsky-type stain.'
  }
];

let qi = 0;
let answered = false;

function renderQuiz() {
  answered = false;
  const q = questions[qi];

  $('quizBox').innerHTML = `
    <p>QUESTION ${qi + 1} OF ${questions.length}</p>
    <h3>${q.q}</h3>
    <div class="answers">
      ${q.a.map((a, i) =>
        `<button class="answer" data-answer="${i}">
          ${String.fromCharCode(65 + i)}. ${a}
        </button>`
      ).join('')}
    </div>
    <div id="feedback" class="feedback"></div>
  `;

  document.querySelectorAll('[data-answer]').forEach(b => {
    b.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      const selected = Number(b.dataset.answer);

      document.querySelectorAll('[data-answer]').forEach((x, i) => {
        if (i === q.c) x.classList.add('correct');
        if (i === selected && selected !== q.c)
          x.classList.add('wrong');
      });

      $('feedback').textContent =
        (selected === q.c ? 'Correct! ' : 'Not quite. ') + q.e;
    });
  });
}

$('nextQuiz').addEventListener('click', () => {
  qi = (qi + 1) % questions.length;
  renderQuiz();
});

renderQuiz();

if ('serviceWorker' in navigator &&
    location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .catch(console.error);
  });
}
