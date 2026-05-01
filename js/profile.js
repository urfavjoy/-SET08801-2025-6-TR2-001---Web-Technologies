(function () {
  if (typeof CATEGORIES === 'undefined') return;

  const history  = () => CQ.getHistory();          
  const profile  = () => CQ.getProfile();
  const achState = () => CQ.getAchievements();

 

  function renderProfileCard() {
    const p = profile();
    const h = history();
    const { stats, unlocked } = achState();
    const initial = (p.name || 'M').trim().charAt(0).toUpperCase();

    const level = levelFor(stats.totalQuizzes);

    document.getElementById('profileCard').innerHTML = `
      <div class="avatar">${initial}</div>
      <div class="profile-name" id="pName">${escapeHtml(p.name)}</div>
      <span class="profile-level badge badge-gold">${level.label}</span>

      <div class="profile-stats">
        <div class="ps-row">
          <span class="ps-label">Quizzes</span>
          <span class="ps-value">${h.length}</span>
        </div>
        <div class="ps-row">
          <span class="ps-label">Best score</span>
          <span class="ps-value">🏆 ${stats.bestScore || 0}</span>
        </div>
        <div class="ps-row">
          <span class="ps-label">Top accuracy</span>
          <span class="ps-value">${stats.bestAccuracy}%</span>
        </div>
        <div class="ps-row">
          <span class="ps-label">Longest streak</span>
          <span class="ps-value">🔥 ${stats.bestStreak}</span>
        </div>
        <div class="ps-row">
          <span class="ps-label">Achievements</span>
          <span class="ps-value">${unlocked.size} / 9</span>
        </div>
      </div>

      <form class="edit-name-form" id="nameForm">
        <label class="form-label">Display name</label>
        <input class="form-input" id="nameInput" value="${escapeAttr(p.name)}" maxlength="20" />
        <button class="btn btn-outline btn-sm mt-8 w-full" type="submit">Save name</button>
      </form>
    `;

    document.getElementById('nameForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('nameInput').value.trim();
      if (!name) return;
      CQ.setProfile({ name });
      CQ.toast('Name updated', 'success');
      renderProfileCard();
    });
  }

  function levelFor(n) {
    if (n >= 50) return { label: 'Director' };
    if (n >= 20) return { label: 'Cinephile' };
    if (n >= 10) return { label: 'Critic' };
    if (n >=  3) return { label: 'Regular' };
    return { label: 'Newcomer' };
  }

 

  function renderProgress() {
    const h = history();
    const list = document.getElementById('catProgress');
    const empty = document.getElementById('noProgress');

    if (!h.length) {
      list.innerHTML = '';
      empty.style.display = 'block';
      return;
    }
    empty.style.display = 'none';

    list.innerHTML = CATEGORIES.map(c => {
      const mine = h.filter(r => r.category === c.id);
      const played = mine.length;
      const best   = mine.reduce((m, r) => r.score > m ? r.score : m, 0);
      const bestAcc = mine.reduce((m, r) => r.accuracy > m ? r.accuracy : m, 0);

      const totalQs = QUESTIONS.filter(q => q.category === c.id).length;
      const pct     = Math.min(100, Math.round((played / 5) * 100)); 

      return `
        <div class="cp-row">
          <div class="cp-header">
            <div>
              <div class="cp-name">${c.icon} ${c.name}</div>
              <div class="cp-meta">${played} ${played === 1 ? 'round' : 'rounds'} played · ${totalQs} questions total</div>
            </div>
            <div class="cp-best">🏆 ${best || 0}</div>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="cp-meta mt-8">Top accuracy: ${bestAcc}%</div>
        </div>
      `;
    }).join('');
  }


  function renderAchievements() {
    const { unlocked, all } = achState();
    document.getElementById('achCount').textContent = `(${unlocked.size} / ${all.length})`;
    document.getElementById('achievementsGrid').innerHTML = all.map(a => {
      const got = unlocked.has(a.id);
      return `
        <div class="ach-card ${got ? 'unlocked' : 'locked'}">
          <div class="ach-icon">${a.icon}</div>
          <div class="ach-title">${a.title}</div>
          <div class="ach-desc">${a.desc}</div>
        </div>
      `;
    }).join('');
  }



  function renderHistory() {
    const h = history().slice().reverse(); // newest first
    const list  = document.getElementById('historyList');
    const empty = document.getElementById('noHistory');
    const count = document.getElementById('historyCount');

    count.textContent = h.length ? `${h.length} quiz${h.length === 1 ? '' : 'zes'}` : '';

    if (!h.length) {
      list.innerHTML = '';
      empty.style.display = 'block';
      return;
    }
    empty.style.display = 'none';

    list.innerHTML = h.map(r => `
      <div class="history-item">
        <div class="h-icon">${CQ.categoryIcon(r.category)}</div>
        <div class="h-info">
          <div class="h-title">${CQ.categoryName(r.category)} — ${r.correct}/${r.total} correct</div>
          <div class="h-meta">${formatDate(r.date)} · ${r.accuracy}% accuracy · 🔥 ${r.maxStreak} streak</div>
        </div>
        <div>
          <div class="h-grade" style="color:${gradeColor(r.accuracy)}">${CQ.grade(r.accuracy)}</div>
          <div class="h-score text-sm">🏆 ${r.score}</div>
        </div>
      </div>
    `).join('');
  }

  function gradeColor(acc) {
    if (acc >= 85) return 'var(--gold)';
    if (acc >= 55) return 'var(--green-light)';
    return 'var(--red-light)';
  }
  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
         + ' · ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  }



  function wireTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
      });
    });
  }

  

  function wireReset() {
    document.getElementById('resetBtn').addEventListener('click', () => {
      const ok = confirm('Delete all quiz history, achievements, and profile data?\n\nThis cannot be undone.');
      if (!ok) return;
      CQ.resetAll();
      CQ.toast('All data reset.', 'success');
      renderAll();
    });
  }


  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    })[c]);
  }
  function escapeAttr(s) {
    return String(s).replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  /* ---------- boot ---------- */
  function renderAll() {
    renderProfileCard();
    renderProgress();
    renderAchievements();
    renderHistory();
  }

  wireTabs();
  wireReset();
  renderAll();
})();
