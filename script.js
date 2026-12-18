function goToPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));

  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function revealYes() {
  const cover = document.getElementById('surprise-cover');
  const card = document.getElementById('yes-card');
  if (!cover || !card) return;

  cover.classList.add('hidden');
  card.classList.remove('hidden');
  card.classList.add('pop-in');

  const emojis = ['❤️', '💖', '🤍', '✨', '🌹'];
  for (let i = 0; i < 35; i++) {
    const piece = document.createElement('span');
    piece.classList.add('confetti-piece');
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.animationDuration = (Math.random() * 2 + 2.2) + 's';
    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 4500);
  }
}