(function () {
  if (typeof QUESTIONS === 'undefined' || typeof CATEGORIES === 'undefined') return;


  const $ = id => document.getElementById(id);
  const setup   = $('setupScreen');
  const quiz    = $('quizScreen');
  const results = $('resultsScreen');


  const ROUND_SIZE = 10;


  const game = {
    questions: [],  
    current:   0,
    score:     0,
    streak:    0,
    maxStreak: 0,
    answers:   [],  
    timerId:   null,
    timeLeft:  0,
    timeLimit: 20,
    locked:    false  
  };

 
  function renderCategoryOptions() {
    const wrap = $('catOptions');
    wrap.innerHTML = '';
    const items = [
      { id: 'all',   label: 'All'   },
      { id: 'mixed', label: '🎲 Mixed' },
      ...CATEGORIES.map(c => ({ id: c.id, label: `${c.icon} ${c.name}` }))
    ];
    for (const it of items) {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.dataset.cat = it.id;
      b.textContent = it.label;
      if (it.id === 'all') b.classList.add('selected');
      wrap.appendChild(b);
    }

    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.option-btn');
      if (!btn) return;
      wrap.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  }

  
  function wireToggleGroups() {
    document.querySelectorAll('.option-group').forEach(group => {
      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.option-btn');
        if (!btn) return;
       
        if (btn.dataset.diff !== undefined || btn.dataset.time !== undefined) {
          group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        }
      });
    });
  }

  function readSelection() {
    const cat  = document.querySelector('#catOptions .option-btn.selected')?.dataset.cat  || 'all';
    const diff = document.querySelector('[data-diff].selected')?.dataset.diff             || 'all';
    const time = document.querySelector('[data-time].selected')?.dataset.time             || '20';
    return { cat, diff, time };
  }


  function applyUrlParams() {
    const p = new URLSearchParams(location.search);
    const cat = p.get('category');
    const diff = p.get('difficulty');
    if (!cat) return false;

    const catBtn = document.querySelector(`#catOptions .option-btn[data-cat="${CSS.escape(cat)}"]`);
    if (catBtn) {
      document.querySelectorAll('#catOptions .option-btn').forEach(b => b.classList.remove('selected'));
      catBtn.classList.add('selected');
    }
    if (diff) {
      const d = document.querySelector(`[data-diff="${CSS.escape(diff)}"]`);
      if (d) {
        document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove('selected'));
        d.classList.add('selected');
      }
    }
    return true;
  }


  function buildRound({ cat, diff, time }) {
    // Category filter
    let pool = QUESTIONS.slice();
    if (cat !== 'all' && cat !== 'mixed') {
      pool = pool.filter(q => q.category === cat);
    }

    if (diff !== 'all') {
      const d = Number(diff);
      pool = pool.filter(q => q.difficulty === d);
    }
  
    pool = CQ.shuffle(pool).slice(0, ROUND_SIZE);

    // Reset state
    game.questions = pool;
    game.current   = 0;
    game.score     = 0;
    game.streak    = 0;
    game.maxStreak = 0;
    game.answers   = [];
    game.timeLimit = Number(time);
  }


  function renderQuestion() {
    const q = game.questions[game.current];

    // Header bits
    $('qCounter').textContent  = `Q ${game.current + 1} / ${game.questions.length}`;
    $('qCategory').textContent = CQ.categoryName(q.category);
    $('qDiff').textContent     = '★'.repeat(q.difficulty) + '☆'.repeat(3 - q.difficulty) +
                                 ' · ' + ['Easy','Medium','Hard'][q.difficulty - 1];
    $('questionText').textContent = q.question;
    $('scoreLive').textContent    = `🏆 ${game.score}`;
    $('streakDisplay').innerHTML  = game.streak >= 2
      ? `🔥 <span>${game.streak} streak</span>`
      : '';


    $('progressFill').style.width =
      ((game.current) / game.questions.length * 100) + '%';

    // Shuffle options but track the correct one by value.
    const correctValue = q.options[q.correctIndex];
    const shuffled = CQ.shuffle(q.options);
    const grid = $('optionsGrid');
    grid.innerHTML = shuffled.map((opt, i) => `
      <button class="option" data-value="${escapeAttr(opt)}">
        <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
        <span>${opt}</span>
      </button>
    `).join('');


    const fb = $('feedbackPanel');
    fb.classList.remove('show', 'correct-fb', 'wrong-fb');

    game.locked = false;


    grid.onclick = (e) => {
      const btn = e.target.closest('.option');
      if (!btn || game.locked) return;
      handleAnswer(btn.dataset.value, correctValue);
    };

    
    startTimer();
  }

  function startTimer() {
    clearInterval(game.timerId);
    if (game.timeLimit === 0) {
      $('timerNum').textContent = '∞';
      $('timerFill').style.width = '100%';
      return;
    }
    game.timeLeft = game.timeLimit;
    updateTimerUI();
    game.timerId = setInterval(() => {
      game.timeLeft--;
      updateTimerUI();
      if (game.timeLeft <= 0) {
        clearInterval(game.timerId);
       
        handleAnswer(null, game.questions[game.current].options[game.questions[game.current].correctIndex]);
      }
    }, 1000);
  }

  function updTimer() { updateTimerUI(); } // alias for brevity (unused but tidy)

  function updateTimerUI() {
    $('timerNum').textContent = game.timeLeft;
    const pct = (game.timeLeft / game.timeLimit) * 100;
    $('timerFill').style.width = pct + '%';
    $('timerNum').classList.toggle('warning', game.timeLeft <= 5);
  }


  function handleAnswer(chosenValue, correctValue) {
    if (game.locked) return;
    game.locked = true;
    clearInterval(game.timerId);

    const q        = game.questions[game.current];
    const isRight  = chosenValue === correctValue;
    const timeLeft = game.timeLimit === 0 ? 0 : game.timeLeft;

    document.querySelectorAll('#optionsGrid .option').forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.value === correctValue) btn.classList.add('correct');
      else if (btn.dataset.value === chosenValue) btn.classList.add('wrong');
    });


    let earned = 0;
    if (isRight) {
      const base       = 100;
      const timeBonus  = game.timeLimit ? Math.round((timeLeft / game.timeLimit) * 50) : 0;
      const streakMult = 1 + Math.min(game.streak * 0.1, 1); // caps at 2x
      earned = Math.round((base + timeBonus) * streakMult);
      game.score += earned;
      game.streak += 1;
      if (game.streak > game.maxStreak) game.maxStreak = game.streak;
    } else {
      game.streak = 0;
    }

    game.answers.push({
      qid: q.id,
      chosen: chosenValue,
      correct: isRight,
      timeLeft
    });

    // Feedback panel
    const fb = $('feedbackPanel');
    fb.classList.add('show', isRight ? 'correct-fb' : 'wrong-fb');
    $('feedbackHeadline').innerHTML = isRight
      ? `✅ Correct! <span class="pts-earned">+${earned} pts</span>`
      : (chosenValue == null
          ? `⏱ Time's up — answer was <strong>${correctValue}</strong>`
          : `❌ Wrong — correct answer: <strong>${correctValue}</strong>`);
    $('feedbackTrivia').textContent = q.trivia;
    $('scoreLive').textContent      = `🏆 ${game.score}`;
    $('streakDisplay').innerHTML    = game.streak >= 2
      ? `🔥 <span>${game.streak} streak</span>` : '';
  }


  function showResults() {
    quiz.style.display = 'none';
    results.style.display = 'block';

    const total    = game.questions.length;
    const correct  = game.answers.filter(a => a.correct).length;
    const accuracy = Math.round((correct / total) * 100);
    const grade    = CQ.grade(accuracy);


    const colour = accuracy >= 85 ? 'var(--gold)'
                 : accuracy >= 55 ? 'var(--green-light)'
                 : 'var(--red-light)';

    $('gradeDisplay').innerHTML = `
      <div class="grade-letter" style="color:${colour}">${grade}</div>
      <div class="grade-label">${gradeBlurb(accuracy)}</div>
      <div class="grade-score">🏆 ${game.score}</div>
      <div class="text-dim text-sm">${correct} of ${total} correct · ${accuracy}% accuracy</div>
      <div class="results-stats-grid">
        <div class="r-stat"><div class="v">${correct}</div><div class="l">Correct</div></div>
        <div class="r-stat"><div class="v">${total - correct}</div><div class="l">Wrong</div></div>
        <div class="r-stat"><div class="v">${game.maxStreak}</div><div class="l">Best Streak</div></div>
        <div class="r-stat"><div class="v">${accuracy}%</div><div class="l">Accuracy</div></div>
      </div>
    `;

    // Answer review
    $('reviewSummary').textContent = `${correct}/${total}`;
    $('reviewList').innerHTML = game.questions.map((q, i) => {
      const a = game.answers[i];
      const wasRight = a && a.correct;
      return `
        <div class="review-item ${wasRight ? 'review-correct' : 'review-wrong'}">
          <div class="review-q">${i + 1}. ${q.question}</div>
          <div class="review-ans">
            ${wasRight
              ? `✓ You answered <strong>${q.options[q.correctIndex]}</strong>`
              : `✗ You answered <strong>${a && a.chosen ? a.chosen : '—'}</strong>. Correct: <strong>${q.options[q.correctIndex]}</strong>`}
          </div>
        </div>
      `;
    }).join('');

    // Persist + check for newly unlocked achievements.
    const sel = readSelection();
    const category = sel.cat === 'all' ? 'mixed' : sel.cat;
    const record = {
      id:         Date.now(),
      date:       new Date().toISOString(),
      category,
      difficulty: sel.diff,
      timeLimit:  Number(sel.time),
      playerName: CQ.getProfile().name,
      total, correct, score: game.score, accuracy,
      maxStreak: game.maxStreak,
      answers: game.answers
    };
    const newlyUnlocked = CQ.addResult(record);
    newlyUnlocked.forEach(showAchievementPopup);
  }

  function gradeBlurb(acc) {
    if (acc >= 95) return 'Cinematic genius — roll credits.';
    if (acc >= 85) return 'Impressive — you know your stuff.';
    if (acc >= 70) return 'Solid performance.';
    if (acc >= 55) return 'Not bad — room to grow.';
    if (acc >= 40) return 'Keep watching — and playing.';
    return 'Time to rewatch the classics.';
  }

  function showAchievementPopup(ach) {
    const popup = document.createElement('div');
    popup.className = 'achievement-popup';
    popup.innerHTML = `
      <div class="ach-icon">${ach.icon}</div>
      <div class="ach-title">Achievement unlocked</div>
      <div class="ach-desc"><strong>${ach.title}</strong> — ${ach.desc}</div>
    `;
    document.body.appendChild(popup);
    setTimeout(() => {
      popup.style.transition = 'opacity 0.4s, transform 0.4s';
      popup.style.opacity = '0';
      popup.style.transform = 'translateX(40px)';
      setTimeout(() => popup.remove(), 400);
    }, 4000);
  }

  /* =====================================================================
     STEP 6 — event wiring
     ===================================================================== */

  function start() {
    const sel = readSelection();
    buildRound(sel);
    if (!game.questions.length) {
      CQ.toast('No questions match that filter — try a different combo.', 'error');
      return;
    }
    setup.style.display   = 'none';
    results.style.display = 'none';
    quiz.style.display    = 'block';
    renderQuestion();
  }

  function next() {
    game.current++;
    if (game.current >= game.questions.length) {
      showResults();
    } else {
      renderQuestion();
    }
  }

  function playAgain() {
    results.style.display = 'none';
    setup.style.display   = 'block';
  }

  /* ---------- helpers ---------- */
  function escapeAttr(s) {
    return String(s).replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  /* ---------- boot ---------- */
  renderCategoryOptions();
  wireToggleGroups();
  $('startBtn').addEventListener('click', start);
  $('nextBtn').addEventListener('click', next);
  $('playAgainBtn').addEventListener('click', playAgain);

  // Auto-start if arrived via ?category=...
  if (applyUrlParams()) {
    // Give the user a beat to see the pre-selected options, then start.
    setTimeout(start, 250);
  }
})();
