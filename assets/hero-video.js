
(() => {
  const video = document.querySelector('.hero-video');

  if (!video) return;

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  video.muted = true;
  video.loop = true;

  function startVideo() {
    if (reducedMotion.matches) {
      video.pause();
      return;
    }

    if (!video.hasAttribute('src')) {
      const src = video.dataset.videoSrc;

      if (!src) return;

      video.src = src;
    }

    video.play().catch(() => {
      console.warn('Reprodução automática bloqueada.');
    });
  }

  video.addEventListener('error', () => {
    video.hidden = true;
  });

  reducedMotion.addEventListener('change', startVideo);

  startVideo();
})();
