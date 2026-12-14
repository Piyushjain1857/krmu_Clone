// ------------------------------------------------------------
// 3. HERO VIDEO CONTROLS
// ------------------------------------------------------------
export function initHeroControls() {
  const heroVideo = document.querySelector('video');
  const audioBtn = document.querySelector('button:has(svg.lucide-volume-x), button:has(svg.lucide-volume-2)');
  const playBtn = document.querySelector('button:has(svg.lucide-pause), button:has(svg.lucide-play)');

  if (!heroVideo) return;

  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      const textSpan = audioBtn.querySelector('span') || audioBtn;
      if (heroVideo.muted) {
        audioBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-x"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>
          <span>Unmute</span>
        `;
      } else {
        audioBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
          <span>Mute</span>
        `;
      }
    });
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play();
        playBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pause"><rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/></svg>
          <span>Pause</span>
        `;
      } else {
        heroVideo.pause();
        playBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play"><polygon points="6 3 20 12 6 21 6 3"/></svg>
          <span>Play</span>
        `;
      }
    });
  }
}
