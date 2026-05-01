(function () {
  if (typeof CATEGORIES === 'undefined') return;

  
  const strip = document.getElementById('filmStrip');
  if (strip) {
    
    let html = '';
    for (let i = 0; i < 8; i++) {
      html += '<div class="film-hole"></div><div class="film-frame"></div>';
    }
    html += '<div class="film-hole"></div>';
    strip.innerHTML = html;
  }


  const heroStats = document.getElementById('heroStats');
  if (heroStats) {
    const history = CQ.getHistory();
    const { stats } = CQ.getAchievements();
    heroStats.innerHTML = `
      <div class="hero-stat">
        <span class="num">${QUESTIONS.length}</span>
        <span class="lbl">Questions</span>
      </div>
      <div class="hero-stat">
        <span class="num">${CATEGORIES.length}</span>
        <span class="lbl">Categories</span>
      </div>
      <div class="hero-stat">
        <span class="num">${history.length}</span>
        <span class="lbl">Quizzes Played</span>
      </div>
      <div class="hero-stat">
        <span class="num">${stats.bestScore || 0}</span>
        <span class="lbl">High Score</span>
      </div>
    `;
  }


  const catGrid = document.getElementById('catGrid');
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map(cat => {
      const count = QUESTIONS.filter(q => q.category === cat.id).length;
      return `
        <a class="cat-card animate-fade-up" href="quiz.html?category=${cat.id}&difficulty=all">
          <div class="cat-icon">${cat.icon}</div>
          <div class="cat-title">${cat.name}</div>
          <div class="cat-desc">${cat.desc}</div>
          <div class="cat-count">${count} questions</div>
        </a>
      `;
    }).join('');
  }

  const activity = document.getElementById('activityList');
  if (activity) {
    const history = CQ.getHistory().slice().reverse().slice(0, 5); // newest first, top 5
    if (!history.length) {
      activity.innerHTML = `
        <div class="empty-state">
          <div class="icon">🎬</div>
          <p>No quizzes yet — take your first one!</p>
          <a href="quiz.html" class="btn btn-primary mt-16">🎲 Start a Quiz</a>
        </div>
      `;
    } else {
      activity.innerHTML = history.map(r => `
        <div class="activity-item">
          <div class="activity-icon">${CQ.categoryIcon(r.category)}</div>
          <div class="activity-info">
            <div class="activity-title">${CQ.categoryName(r.category)} — ${CQ.grade(r.accuracy)}</div>
            <div class="activity-meta">${formatWhen(r.date)} · ${r.correct}/${r.total} correct</div>
          </div>
          <div class="activity-score">🏆 ${r.score}</div>
        </div>
      `).join('');
    }
  }

  function formatWhen(iso) {
    const then = new Date(iso).getTime();
    if (!then) return '';
    const diffMin = Math.floor((Date.now() - then) / 60000);
    if (diffMin < 1)    return 'just now';
    if (diffMin < 60)   return diffMin + ' min ago';
    const h = Math.floor(diffMin / 60);
    if (h < 24) return h + 'h ago';
    const d = Math.floor(h / 24);
    if (d < 30) return d + 'd ago';
    return new Date(iso).toLocaleDateString();
  }
})();
