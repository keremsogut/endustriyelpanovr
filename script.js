// YouTube video ID'sini buradan kolayca güncelleyebilirsiniz.
// Örnek: https://www.youtube.com/watch?v=ABC123XYZ -> "ABC123XYZ"
const YOUTUBE_VIDEO_ID = "";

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
