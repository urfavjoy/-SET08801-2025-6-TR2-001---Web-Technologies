(function () {
  if (typeof CATEGORIES === 'undefined') return;

  const podium       = document.getElementById('podium');
  const lbTable      = document.getElementById('lbTable');
  const catFiltersEl = document.getElementById('catFilters');
  const yourStats    = document.getElementById('yourStats');
  const bestByCat    = document.getElementById('bestByCat');

  const history = CQ.getHistory();
  let activeFilter = 'all';

 
  for (const c of CATEGORIES) {
    const b = document.createElement('button');
    b.className = 'lb-filter-btn';
    b.dataset.filter = c.id;
    b.textContent = `${c.icon} ${c.name}`;
    catFiltersEl.appendChild(b);
  }

  document.querySelector('.lb-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.lb-filter-btn');
    if (!btn) return;
    document.querySelectorAll('.lb-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderTable();
  });


  function renderPodium() {
    const top3 = history.slice().sort((a, b) => b.score - a.score).slice(0, 3);
    if (!top3.length) {
      podium.innerHTML = `<div class="empty-lb">No scores yet — go play a quiz.</div>`;
      return;
    }
    
    const order = [1, 0, 2];
    podium.innerHTML = order.map(i => {
      const r = top3[i];
      if (!r) return `<div class="podium-spot" style="visibility:hidden"></div>`;
      const place = i + 1;
      const trophy = ['🥇','🥈','🥉'][i];
      const cls = ['podium-1st','podium-2nd','podium-3rd'][i];
      const playerName = r.playerName || CQ.getProfile().name;
      return `
        <div class="podium-spot ${cls}">
          <div class="podium-name">${escapeHtml(playerName)}</div>
          <div class="podium-score">🏆 ${r.score} · ${CQ.categoryName(r.category)}</div>
          <div class="podium-block">${trophy}</div>
        </div>
      `;
    }).join('');
  }

 
  function renderTable() {
    let rows = history.slice().sort((a, b) => b.score - a.score);

    if (activeFilter === 'top10')  rows = rows.slice(0, 10);
    else if (activeFilter !== 'all') rows = rows.filter(r => r.category === activeFilter);

    if (!rows.length) {
      lbTable.innerHTML = `<div class="empty-lb">
        No scores in this filter. <a href="quiz.html">Play a quiz →</a>
      </div>`;
      return;
    }

    lbTable.innerHTML = rows.map((r, i) => {
      const rank = i + 1;
      const rankClass = rank <= 3 ? ` rank-${rank}` : '';
      const rowClass  = rank <= 3 ? ' top-3' : '';
      const playerName = r.playerName || CQ.getProfile().name;
      return `
        <div class="lb-row${rowClass}">
          <div class="lb-rank${rankClass}">#${rank}</div>
          <div class="lb-name">
            ${escapeHtml(playerName)}
            <div class="lb-cat">${CQ.categoryIcon(r.category)} ${CQ.categoryName(r.category)} · ${CQ.grade(r.accuracy)}</div>
          </div>
          <div class="lb-score">🏆 ${r.score}</div>
          <div class="lb-date">${formatWhen(r.date)}</div>
        </div>
      `;
    }).join('');
  }

  function renderSidebar() {
    const { stats } = CQ.getAchievements();
    yourStats.innerHTML = `
      <div class="ys-stat"><div class="v">${stats.totalQuizzes}</div><div class="l">Quizzes</div></div>
      <div class="ys-stat"><div class="v">${stats.bestScore}</div><div class="l">Best Score</div></div>
      <div class="ys-stat"><div class="v">${stats.bestStreak}</div><div class="l">Best Streak</div></div>
      <div class="ys-stat"><div class="v">${stats.bestAccuracy}%</div><div class="l">Top Accuracy</div></div>
    `;


    const bestPerCat = {};
    for (const r of history) {
      if (!bestPerCat[r.category] || r.score > bestPerCat[r.category]) {
        bestPerCat[r.category] = r.score;
      }
    }

    bestByCat.innerHTML = CATEGORIES.map(c => {
      const best = bestPerCat[c.id];
      return `
        <div class="bbc-row">
          <span class="name">${c.icon} ${c.name}</span>
          <span class="score">${best != null ? '🏆 ' + best : '—'}</span>
        </div>
      `;
    }).join('');
  }

  
  function formatWhen(iso) {
    const t = new Date(iso).getTime();
    if (!t) return '';
    const days = Math.floor((Date.now() - t) / 86400000);
    if (days < 1)  return 'today';
    if (days < 7)  return days + 'd';
    if (days < 30) return Math.floor(days / 7) + 'w';
    return new Date(iso).toLocaleDateString();
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    })[c]);
  }

  
  renderPodium();
  renderTable();
  renderSidebar();
})();
