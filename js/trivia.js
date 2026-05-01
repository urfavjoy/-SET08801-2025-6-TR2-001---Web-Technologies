/* =====================================================================
   trivia.js — trivia.html
   Browse every question + its trivia fact.
   Search box + category filter + difficulty filter + "Did you know?" banner.
   ===================================================================== */

(function () {
  if (typeof QUESTIONS === 'undefined') return;

  const search = document.getElementById('searchInput');
  const catSel = document.getElementById('catFilter');
  const difSel = document.getElementById('diffFilter');
  const grid   = document.getElementById('triviaGrid');
  const count  = document.getElementById('resultsCount');

  /* ---------- build the category dropdown once ---------- */
  for (const c of CATEGORIES) {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.icon} ${c.name}`;
    catSel.appendChild(opt);
  }

  /* ---------- random "Did you know?" banner ---------- */
  const factEl = document.getElementById('randomFact');
  function pickFact() {
    const q = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
    factEl.textContent = q.trivia;
  }
  pickFact();
  document.getElementById('newFactBtn').addEventListener('click', pickFact);

  /* ---------- filtering & rendering ---------- */

  const diffStars = n => '★'.repeat(n) + '☆'.repeat(3 - n);

  function cardHTML(q) {
    return `
      <article class="trivia-card animate-fade-up">
        <div class="tc-header">
          <div class="tc-cat">
            ${CQ.categoryIcon(q.category)} ${CQ.categoryName(q.category)}
          </div>
          <div class="difficulty" title="${['Easy','Medium','Hard'][q.difficulty - 1]}">
            <span>${diffStars(q.difficulty)}</span>
          </div>
        </div>
        <div class="tc-question">${q.question}</div>
        <div class="tc-answer">${q.options[q.correctIndex]}</div>
        <div class="tc-trivia">${q.trivia}</div>
      </article>
    `;
  }

  function render() {
    const term = search.value.trim().toLowerCase();
    const cat  = catSel.value;
    const dif  = difSel.value;

    const matches = QUESTIONS.filter(q => {
      if (cat && q.category !== cat) return false;
      if (dif && q.difficulty !== Number(dif)) return false;
      if (!term) return true;
      return q.question.toLowerCase().includes(term)
          || q.trivia.toLowerCase().includes(term)
          || q.options.some(o => o.toLowerCase().includes(term));
    });

    count.textContent = matches.length
      ? `Showing ${matches.length} of ${QUESTIONS.length} questions`
      : '';

    grid.innerHTML = matches.length
      ? matches.map(cardHTML).join('')
      : `<div class="no-results">
           <div style="font-size:2rem;margin-bottom:10px">🎬</div>
           <p>No questions match those filters. Try loosening one.</p>
         </div>`;
  }

  /* ---------- events ---------- */
  search.addEventListener('input', render);
  catSel.addEventListener('change', render);
  difSel.addEventListener('change', render);

  render();
})();
