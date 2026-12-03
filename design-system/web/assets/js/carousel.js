/* Hero carousel: slides cross-fade every 7 seconds, with previous and next buttons.
   It stops while the pointer or keyboard focus is on it, and never moves on its own for visitors
   who ask for reduced motion. Arrow keys move between slides. */
(() => {
  const DELAY = 7000;

  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const slides = [...root.querySelectorAll('.slide')];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    let timer = null;
    let held = false;

    function schedule() {
      clearTimeout(timer);
      if (!still && !held && !document.hidden) timer = setTimeout(() => show(current + 1), DELAY);
    }

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.inert = !active;
        slide.setAttribute('aria-hidden', String(!active));
      });
      schedule();
    }

    const hold = (value) => { held = value; schedule(); };
    root.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
    root.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
    root.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(current - 1);
      if (event.key === 'ArrowRight') show(current + 1);
    });
    root.addEventListener('pointerenter', () => hold(true));
    root.addEventListener('pointerleave', () => hold(false));
    root.addEventListener('focusin', () => hold(true));
    root.addEventListener('focusout', (event) => { if (!root.contains(event.relatedTarget)) hold(false); });
    document.addEventListener('visibilitychange', schedule);

    show(0);
  });
})();
