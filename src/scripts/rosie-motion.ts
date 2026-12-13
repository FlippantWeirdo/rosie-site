const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const targets = document.querySelectorAll<HTMLElement>('[data-scene], [data-scrub]');
const scrubbed = new Set<HTMLElement>();

let observer: IntersectionObserver | undefined;
let frame = 0;

function updateScroll() {
  frame = 0;
  const height = window.innerHeight;
  const positions = [...scrubbed].map((element) => {
    const bounds = element.getBoundingClientRect();
    const progress = element.dataset.scrub === 'process'
      ? (height * .9 - bounds.top) / (bounds.height + height * .54)
      : (height - bounds.top) / (height + bounds.height);
    return { element, progress: Math.min(1, Math.max(0, progress)) };
  });

  for (const { element, progress } of positions) {
    element.style.setProperty('--scroll-progress', progress.toFixed(4));
  }
}

function requestUpdate() {
  if (!frame && scrubbed.size && !document.hidden) {
    frame = window.requestAnimationFrame(updateScroll);
  }
}

function configureMotion() {
  observer?.disconnect();
  window.removeEventListener('scroll', requestUpdate);
  window.removeEventListener('resize', requestUpdate);
  window.cancelAnimationFrame(frame);
  frame = 0;
  scrubbed.clear();

  const enabled = !reducedMotion.matches && 'IntersectionObserver' in window;
  document.documentElement.classList.toggle('motion-ready', enabled);

  for (const element of targets) {
    element.classList.remove('scene-visible', 'scene-entered');
    element.style.removeProperty('--scroll-progress');
  }

  if (!enabled) return;

  observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const scene = target as HTMLElement;
      scene.classList.toggle('scene-visible', isIntersecting);
      if (isIntersecting) scene.classList.add('scene-entered');

      if (scene.dataset.scrub === undefined) continue;
      if (isIntersecting) scrubbed.add(scene);
      else scrubbed.delete(scene);
    }
    requestUpdate();
  });

  targets.forEach((target) => observer?.observe(target));
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
}

document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('motion-paused', document.hidden);
  requestUpdate();
});
reducedMotion.addEventListener('change', configureMotion);
configureMotion();
