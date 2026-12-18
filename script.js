// YouTube video ID'si
const YOUTUBE_VIDEO_ID = "uB6pXvhMxWU";

document.addEventListener("DOMContentLoaded", () => {
  const player = document.getElementById("yt-player");
  const note = document.getElementById("video-note");

  if (YOUTUBE_VIDEO_ID && player) {
    player.src = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0`;
    if (note) {
      note.style.display = "none";
    }
  }
});

// Karanlık / Aydınlık Tema Geçişi (Varsayılan: Karanlık)
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  const themeIcon = themeToggle.querySelector('.theme-icon');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('panovr-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);
  themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('panovr-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}
