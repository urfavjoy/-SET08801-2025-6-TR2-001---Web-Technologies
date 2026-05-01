(function () {
  
  const grid = document.getElementById('catGrid');
  if (!grid) return;
  if (typeof CATEGORIES === 'undefined' || typeof QUESTIONS === 'undefined') {
    console.warn('[categories] questions.js must load before categories.js');
    return;
  }

  /* ---------- helpers ---------- */


  function countsFor(catId) {
    const qs = QUESTIONS.filter(q => q.category === catId);
    return {
      total:  qs.length,
      easy:   qs.filter(q => q.difficulty === 1).length,
      medium: qs.filter(q => q.difficulty === 2).length,
      hard:   qs.filter(q => q.difficulty === 3).length,
    };
  }


  function bestFor(catId) {
    try {
      const history = JSON.parse(localStorage.getItem('cinequiz.history') || '[]');
      const best = history
        .filter(r => r && r.category === catId)
        .reduce((max, r) => (r.score > max ? r.score : max), 0);
      return best > 0 ? best : null;
    } catch (_) {
      return null; // storage disabled / bad JSON — fine, just hide the block
    }
  }

  /* ---------- card template ---------- */

  function cardHTML(cat) {
    const c = countsFor(cat.id);
    const best = bestFor(cat.id);

   
    const bestBlock = best != null
      ? `<div class="your-best">
           <span class="label">Your best</span>
           <span class="value">🏆 ${best} pts</span>
         </div>`
      : '';

    return `
      <article class="cat-big-card animate-fade-up">
        <div class="cat-header">
          <div class="cat-big-icon">${cat.icon}</div>
          <div>
            <h3 class="cat-big-title">${cat.name}</h3>
            <p class="cat-big-desc">${cat.desc}</p>
          </div>
        </div>
        <div class="cat-body">

          <div class="difficulty-breakdown">
            <div class="diff-pill diff-easy">
              <span class="num">${c.easy}</span>Easy
            </div>
            <div class="diff-pill diff-medium">
              <span class="num">${c.medium}</span>Medium
            </div>
            <div class="diff-pill diff-hard">
              <span class="num">${c.hard}</span>Hard
            </div>
          </div>

          <div class="cat-stats-row">
            <span>${c.total} questions</span>
            <span>10 per round</span>
          </div>

          ${bestBlock}

          <div class="cat-actions">
            <a href="quiz.html?category=${cat.id}&difficulty=all"
               class="btn btn-primary" style="flex:1">Play →</a>
            <a href="quiz.html?category=${cat.id}&difficulty=3"
               class="btn btn-outline">Hard</a>
          </div>

        </div>
      </article>
    `;
  }



  grid.innerHTML = CATEGORIES.map(cardHTML).join('');
})();
