(() => {
  'use strict';
  const tracks = window.CORPID_LYRICS;
  const buttons = [...document.querySelectorAll('.track-select')];
  const title = document.getElementById('lyric-song');
  const body = document.getElementById('lyric-text');
  const heading = document.getElementById('lyrics-heading');
  if (!Array.isArray(tracks) || tracks.length !== buttons.length || !title || !body || !heading) return;
  title.setAttribute('role', 'status');
  title.setAttribute('aria-live', 'polite');
  function select(index, reveal) {
    if (!tracks[index]) return;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    const track = tracks[index];
    title.textContent = track.title;
    body.lang = track.lang || 'en';
    body.textContent = track.status === 'available' ? track.text
      : track.status === 'instrumental' ? 'Instrumental track.'
      : 'Lyrics unavailable';
    if (reveal && window.matchMedia('(max-width: 600px)').matches) {
      const rect = heading.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) {
        heading.scrollIntoView({block:'start', behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      }
    }
  }
  buttons.forEach((button, index) => {
    button.setAttribute('aria-controls', 'lyric-text');
    button.addEventListener('click', () => select(index, true));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % buttons.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + buttons.length - 1) % buttons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      else return;
      event.preventDefault();
      select(next, false);
      buttons[next].focus();
    });
  });
  select(0, false);
})();
