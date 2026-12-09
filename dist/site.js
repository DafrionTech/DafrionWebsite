'use strict';

const stages = [
  { status: 'Business intent', title: 'Connect the ambition to the work.', copy: 'A service improvement goal connects to a capability, an initiative and a measure of success.', rows: [['GOAL', 'Improve service delivery'], ['INITIATIVE', 'Address a capacity constraint'], ['MEASURE', 'Agree a baseline, target and deadline']] },
  { status: 'Operational evidence', title: 'See what execution is telling you.', copy: 'Incoming observations are evaluated against the agreed measure. A finding keeps the evidence connected to the goal it affects.', rows: [['OBSERVATION', 'The service measure is below target'], ['CONTEXT', 'Inspect the capability and its dependencies'], ['INVESTIGATION', 'Review evidence, uncertainty and possible causes']] },
  { status: 'Informed adjustment', title: 'Choose the next change with context.', copy: 'Use the findings to prepare a response. Review the exact proposal, approve the accepted change and continue measuring the outcome.', rows: [['REVIEW', 'Compare options and their assumptions'], ['DECISION', 'Approve a specific change to the plan'], ['FEEDBACK', 'Track subsequent evidence against the goal']] },
];
const tabs = [...document.querySelectorAll('[data-stage]')];
function selectStage(index) {
  tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
  document.getElementById('thread-panel').setAttribute('aria-labelledby', `stage-${index}`);
  const stage = stages[index];
  document.getElementById('stage-status').textContent = stage.status;
  document.getElementById('stage-title').textContent = stage.title;
  document.getElementById('stage-copy').textContent = stage.copy;
  document.getElementById('thread-flow').replaceChildren(...stage.rows.map(([label, value]) => {
    const row = document.createElement('div');
    const key = document.createElement('span');
    const text = document.createElement('strong');
    key.textContent = label; text.textContent = value; row.append(key, text); return row;
  }));
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectStage(index));
  tab.addEventListener('keydown', event => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    selectStage(next); tabs[next].focus();
  });
});

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');
function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); navLinks.classList.remove('is-open'); }
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(expanded)); navLinks.classList.toggle('is-open', expanded);
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); } });
window.matchMedia('(min-width: 1001px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

// Use the app's original atlas and idle cadence. Animation can always be paused.
const pet = document.querySelector('.hero-pet');
const motionButton = document.querySelector('.motion-toggle');
if (pet && motionButton) {
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const idleDurations = [1680, 660, 660, 840, 840, 1920];
let animationPaused = motionPreference.matches;
let petTimer = null;
let frame = 0;
function updateMotionButton() { motionButton.setAttribute('aria-pressed', String(animationPaused)); motionButton.textContent = animationPaused ? 'Play animation' : 'Pause animation'; }
function schedulePet() {
  clearTimeout(petTimer); petTimer = null;
  if (animationPaused || document.hidden) return;
  petTimer = setTimeout(() => { frame = (frame + 1) % idleDurations.length; pet.style.backgroundPosition = `${frame / 7 * 100}% 0%`; schedulePet(); }, idleDurations[frame]);
}
motionButton.addEventListener('click', () => { animationPaused = !animationPaused; updateMotionButton(); schedulePet(); });
motionPreference.addEventListener('change', event => { animationPaused = event.matches; updateMotionButton(); schedulePet(); });
document.addEventListener('visibilitychange', schedulePet);
updateMotionButton(); schedulePet();
}

// Titles and direct links remain usable if YouTube's thumbnail service is unavailable.
document.querySelectorAll('.video-thumb img').forEach(img => {
  function hideFailedThumbnail() { img.classList.add('failed'); }
  img.addEventListener('error', hideFailedThumbnail);
  if (img.complete && img.naturalWidth === 0) hideFailedThumbnail();
});
