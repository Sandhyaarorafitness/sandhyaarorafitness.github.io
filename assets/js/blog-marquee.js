(function () {
  const track = document.getElementById('homeBlogTrack');
  const group = track && track.querySelector('.home-blog-group');
  if (group) {
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    track.appendChild(clone);
  }

  const toggle = document.getElementById('homeBlogMotionToggle');
  if (track && toggle) {
    toggle.addEventListener('click', () => {
      const paused = track.classList.toggle('is-paused');
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.setAttribute('aria-label', paused ? 'Play article carousel' : 'Pause article carousel');
      toggle.setAttribute('title', paused ? 'Play article carousel' : 'Pause article carousel');
    });
  }
})();
