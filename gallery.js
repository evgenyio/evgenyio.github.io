// Side projects and games, two rows of pictures. A row that is wider than the column (from 721 to about 900 px)
// runs off the page and gets arrows to step through it; on a phone a finger swipes.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.shelf').forEach((shelf) => {
    const track = shelf.querySelector('.track'), arrows = shelf.querySelector('.arrows');
    const [prev, next] = arrows.children;
    const step = () => track.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const update = () => {
      arrows.hidden = track.scrollWidth <= track.clientWidth + 1;
      prev.disabled = track.scrollLeft < 2;
      next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 2;
    };
    [prev, next].forEach((b) => b.addEventListener('click', () =>
      track.scrollBy({ left: step() * b.dataset.step, behavior: still.matches ? 'auto' : 'smooth' })));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  });
  // a link to /#games lands there once the fonts above it have settled
  const target = ['#projects', '#games'].includes(location.hash) && document.querySelector(location.hash);
  if (target && document.fonts) document.fonts.ready.then(() => target.scrollIntoView({ behavior: 'instant' }));
})();
