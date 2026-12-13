const timeline = document.querySelector<HTMLElement>('[data-journey-timeline]');
const stage = document.getElementById('journey-stage');

if (timeline && stage && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  startJourneyTimeline(timeline, stage);
}

function startJourneyTimeline(timeline: HTMLElement, stage: HTMLElement) {
  const steps = [...timeline.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const markers = [...timeline.querySelectorAll<SVGCircleElement>('[data-journey-progress]')];
  if (steps.length < 2 || steps.length !== markers.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stepDuration = 5000;
  let inView = false;
  let progress: Animation | undefined;

  function clearProgress() {
    progress?.cancel();
    progress = undefined;
  }

  function updatePlayback() {
    if (!inView || reducedMotion.matches || document.hidden) {
      progress?.pause();
      return;
    }

    if (progress) {
      if (progress.playState === 'paused') progress.play();
      return;
    }

    const current = steps.findIndex((step) => step.checked);
    const animation = markers[current].animate(
      [{ strokeDashoffset: '1' }, { strokeDashoffset: '0' }],
      { duration: stepDuration, fill: 'forwards' },
    );

    progress = animation;
    animation.finished.then(() => {
      if (progress !== animation) return;

      clearProgress();
      steps[(current + 1) % steps.length].checked = true;
      updatePlayback();
    }, () => {});
  }

  timeline.addEventListener('change', () => {
    clearProgress();
    updatePlayback();
  });

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .4;
    updatePlayback();
  }, { threshold: .4 });

  visibility.observe(stage);
  document.addEventListener('visibilitychange', updatePlayback);
  reducedMotion.addEventListener('change', () => {
    clearProgress();
    updatePlayback();
  });
  updatePlayback();
}
