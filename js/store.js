/* =====================================================================
   store.js — localStorage wrapper, achievement engine, toast helper.
   Every other page uses this. Include BEFORE the page-specific script.

   Exposes a single global: window.CQ (short for "CINEquiz").
     CQ.save(key, val)
     CQ.load(key, default)
     CQ.getHistory()        -> array of quiz result records
     CQ.addResult(record)   -> appends a record, returns newly unlocked achievements
     CQ.getAchievements()   -> { unlocked: Set<id>, all: ACHIEVEMENTS }
     CQ.getProfile()        -> { name }
     CQ.setProfile(partial)
     CQ.resetAll()
     CQ.toast(msg, kind)    -> "success" | "error" | "" (default = gold)
     CQ.grade(accuracy)     -> "A+" | "A" | "B" | "C" | "D" | "F"
     CQ.categoryName(id)
     CQ.shuffle(arr)        -> new Fisher–Yates shuffled array

   Record shape (written by quiz.js, read by everybody):
     {
       id, date, category, difficulty, timeLimit,
       total, correct, score, accuracy, maxStreak,
       answers: [{ qid, chosen, correct, timeLeft }]
     }
   ===================================================================== */

(function () {
  const KEY = {
    HISTORY:    'cinequiz.history',
    PROFILE:    'cinequiz.profile',
    ACH:        'cinequiz.achievements'
  };

  /* ---------- low-level storage ---------- */

  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch (e) { console.warn('[store] save failed', e); }
  }

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  /* ---------- history ---------- */

  function getHistory() {
    const arr = load(KEY.HISTORY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function addResult(record) {
    const history = getHistory();
    history.push(record);
    save(KEY.HISTORY, history);
    // Recompute achievements and return the newly unlocked ones (for popup).
    return recomputeAchievements(history);
  }

  /* ---------- achievements ----------
     Each has an `earned(stats)` predicate run against a stats summary
     computed from history. This keeps unlocking logic declarative. */

  const ACHIEVEMENTS = [
    { id: 'first-quiz',  icon: '🎬', title: 'First Roll',         desc: 'Complete your first quiz.',
      earned: s => s.totalQuizzes >= 1 },
    { id: 'perfect',     icon: '🌟', title: 'Perfect Round',      desc: 'Score 100% on any quiz.',
      earned: s => s.bestAccuracy >= 100 },
    { id: 'streak-5',    icon: '🔥', title: 'On a Roll',           desc: 'Answer 5 in a row correctly.',
      earned: s => s.bestStreak >= 5 },
    { id: 'streak-10',   icon: '💫', title: 'Unstoppable',         desc: 'Answer 10 in a row correctly.',
      earned: s => s.bestStreak >= 10 },
    { id: 'ten-games',   icon: '🎞️', title: 'Cinephile',           desc: 'Complete 10 quizzes.',
      earned: s => s.totalQuizzes >= 10 },
    { id: 'all-cats',    icon: '🎭', title: 'Genre Hopper',        desc: 'Play at least one quiz in every category.',
      earned: s => s.categoriesPlayed >= 8 },
    { id: 'hard-mode',   icon: '💀', title: 'Hard Mode Hero',      desc: 'Win a hard-only quiz with 80%+ accuracy.',
      earned: s => s.hardWon },
    { id: 'high-score',  icon: '🏆', title: 'Four-Digit Club',     desc: 'Earn 1,000+ points in a single quiz.',
      earned: s => s.bestScore >= 1000 },
    { id: 'marathon',    icon: '🎟️', title: 'Marathon Viewer',     desc: 'Answer 100 questions across all quizzes.',
      earned: s => s.totalAnswered >= 100 }
  ];

  // Roll up history into a stats object used by achievement predicates.
  function computeStats(history) {
    const cats = new Set();
    let bestAccuracy = 0, bestStreak = 0, bestScore = 0, totalAnswered = 0;
    let hardWon = false;

    for (const r of history) {
      cats.add(r.category);
      if (r.accuracy  > bestAccuracy) bestAccuracy = r.accuracy;
      if (r.maxStreak > bestStreak)   bestStreak   = r.maxStreak;
      if (r.score     > bestScore)    bestScore    = r.score;
      totalAnswered += (r.total || 0);
      if (r.difficulty === '3' && r.accuracy >= 80) hardWon = true;
    }

    return {
      totalQuizzes:     history.length,
      categoriesPlayed: cats.size,
      bestAccuracy, bestStreak, bestScore,
      totalAnswered, hardWon
    };
  }

  // Compare previous vs. current earned lists, persist the new set,
  // and return only what was JUST unlocked (for the popup).
  function recomputeAchievements(history) {
    const stats = computeStats(history);
    const prev  = new Set(load(KEY.ACH, []));
    const now   = new Set(ACHIEVEMENTS.filter(a => a.earned(stats)).map(a => a.id));

    const newly = [];
    for (const id of now) if (!prev.has(id)) newly.push(id);

    save(KEY.ACH, [...now]);
    return newly.map(id => ACHIEVEMENTS.find(a => a.id === id));
  }

  function getAchievements() {
    const unlocked = new Set(load(KEY.ACH, []));
    return { unlocked, all: ACHIEVEMENTS, stats: computeStats(getHistory()) };
  }

  /* ---------- profile ---------- */

  function getProfile() {
    return Object.assign({ name: 'Movie Buff' }, load(KEY.PROFILE, {}));
  }
  function setProfile(partial) {
    save(KEY.PROFILE, Object.assign(getProfile(), partial));
  }

  /* ---------- wipe ---------- */

  function resetAll() {
    for (const k of Object.values(KEY)) localStorage.removeItem(k);
  }

  /* ---------- tiny toast (self-creates a container) ---------- */

  function toast(msg, kind) {
    let box = document.getElementById('toast-container');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toast-container';
      document.body.appendChild(box);
    }
    const t = document.createElement('div');
    t.className = 'toast' + (kind ? ' ' + kind : '');
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => {
      t.style.transition = 'opacity 0.3s';
      t.style.opacity = '0';
      setTimeout(() => t.remove(), 300);
    }, 2600);
  }

  /* ---------- small utilities reused everywhere ---------- */

  function grade(acc) {
    if (acc >= 95) return 'A+';
    if (acc >= 85) return 'A';
    if (acc >= 70) return 'B';
    if (acc >= 55) return 'C';
    if (acc >= 40) return 'D';
    return 'F';
  }

  function categoryName(id) {
    if (id === 'mixed') return 'Mixed Mode';
    const cat = (window.CATEGORIES || []).find(c => c.id === id);
    return cat ? cat.name : id;
  }

  function categoryIcon(id) {
    if (id === 'mixed') return '🎲';
    const cat = (window.CATEGORIES || []).find(c => c.id === id);
    return cat ? cat.icon : '🎬';
  }

  // Fisher–Yates — unbiased shuffle. Returns a NEW array.
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ---------- export ---------- */

  window.CQ = {
    save, load,
    getHistory, addResult,
    getAchievements,
    getProfile, setProfile,
    resetAll, toast,
    grade, categoryName, categoryIcon, shuffle
  };
})();
