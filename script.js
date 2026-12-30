const modal = document.getElementById('modal');
const closeBtn = document.getElementById('close');
const title = document.getElementById('modal-title');
const kicker = document.getElementById('modal-kicker');
const content = document.getElementById('game-content');

const games = {
  trivia: {
    title: 'WilliamEst Trivia',
    kicker: 'KNOW YOUR LORE',
    question: 'In this first edition of WE CONNECT, which fandom are we celebrating?',
    answers: ['Westies', 'A different fandom', 'All fandoms at once'],
    correct: 0,
    explain: 'That’s right! The first edition is made for Westies.'
  },
  fourpics: { title: '4 Pics, 1 Word', kicker: 'PICTURE PUZZLE', puzzle: true },
  dates: { title: 'Date Master', kicker: 'DATES & MOMENTS', coming: 'A date quiz built from verified birthdays and important WilliamEst and Westies dates. We’ll add questions after checking reliable sources.' },
  gifts: { title: 'Gift Detective', kicker: 'SPECIAL GESTURES', coming: 'Match a gift to the giver and occasion. We’ll only include gifts documented in public content or established, well-sourced fandom records.' },
  quotes: { title: 'Quote Challenge', kicker: 'WHO SAID IT?', coming: 'Identify who said a line in an interview, livestream or public appearance. Each quote will have a source reference.' },
  songs: { title: 'Guess the Song', kicker: 'MUSIC ROUND', coming: 'Identify songs from carefully selected clues. We’ll build this round around publicly released William, Est and WilliamEst music.' },
  scenes: { title: 'Complete the Scene', kicker: 'SCREEN & STORY', coming: 'Remember series, characters and memorable scenes. Questions will distinguish on-screen storylines from real-life fandom lore.' },
  ultimate: { title: 'Westie Ultimate Quiz', kicker: 'FOR THE OG WESTIES', coming: 'A harder mixed round covering William, Est, Wesley and Westies history. It will use checked information, not rumours.' }
};

function openGame(key) {
  const game = games[key];
  title.textContent = game.title;
  kicker.textContent = game.kicker;
  content.innerHTML = '';
  if (game.question) {
    const q = document.createElement('p'); q.className = 'question'; q.textContent = game.question; content.appendChild(q);
    const answers = document.createElement('div'); answers.className = 'answers';
    game.answers.forEach((answer, i) => {
      const button = document.createElement('button'); button.className = 'answer'; button.textContent = answer;
      button.addEventListener('click', () => {
        [...answers.children].forEach(b => b.disabled = true);
        button.classList.add(i === game.correct ? 'correct' : 'wrong');
        const feedback = document.createElement('p'); feedback.className = 'feedback';
        feedback.textContent = i === game.correct ? game.explain : 'Not quite. The answer is Westies. This is a starter question.';
        content.appendChild(feedback);
      });
      answers.appendChild(button);
    });
    content.appendChild(answers);
  } else if (game.puzzle) {
    const q = document.createElement('p'); q.className = 'question'; q.textContent = 'What word connects these four clues?'; content.appendChild(q);
    const pics = document.createElement('div'); pics.className = 'puzzle-pics';
    ['👶','👑','🧸','💛'].forEach((emoji, i) => { const p = document.createElement('div'); p.className = 'puzzle-pic'; p.textContent = emoji; pics.appendChild(p); });
    content.appendChild(pics);
    const hint = document.createElement('p'); hint.className = 'coming'; hint.innerHTML = '<b>Hint:</b> WilliamEst’s fandom mascot.'; content.appendChild(hint);
    const form = document.createElement('form'); form.className = 'puzzle-input';
    const input = document.createElement('input'); input.placeholder = 'Your answer'; input.setAttribute('aria-label','Your answer');
    const button = document.createElement('button'); button.textContent = 'Check'; button.type = 'submit';
    form.append(input, button); content.appendChild(form);
    form.addEventListener('submit', e => { e.preventDefault(); const result = document.createElement('p'); result.className = 'feedback'; result.textContent = input.value.trim().toLowerCase() === 'wesley' ? 'Correct! Wesley 🐣' : 'Not quite. Try again!'; const old = content.querySelector('.feedback'); if(old) old.remove(); content.appendChild(result); });
  } else {
    const box = document.createElement('div'); box.className = 'coming'; box.innerHTML = '<b>Coming in the content-building stage.</b><br>' + game.coming; content.appendChild(box);
  }
  modal.hidden = false;
  closeBtn.focus();
}
document.querySelectorAll('[data-game]').forEach(card => card.addEventListener('click', () => openGame(card.dataset.game)));
function closeGame(){ modal.hidden = true; }
closeBtn.addEventListener('click', closeGame);
modal.addEventListener('click', e => { if (e.target === modal) closeGame(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeGame(); });
