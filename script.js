const $$ = s => document.querySelectorAll(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

setTimeout(() => document.body.classList.add('ready'), calm ? 0 : 2800);

// Photo fallback
const img = document.querySelector('.frame img');
const showFallback = () => {
  img.hidden = true;
  document.querySelector('.fallback').hidden = false;
};
img.addEventListener('error', showFallback);
if (img.complete && !img.naturalWidth) showFallback();

// Rotating title highlight
const roles = $$('.roles li');
let current = 0;
if (!calm) setInterval(() => {
  roles[current].classList.remove('on');
  current = (current + 1) % roles.length;
  roles[current].classList.add('on');
}, 2200);

// Panels
function closePanel(d) {
  d.classList.add('closing');
  setTimeout(() => { d.close(); d.classList.remove('closing'); }, calm ? 0 : 200);
}
$$('[data-open]').forEach(btn => btn.addEventListener('click', () =>
  document.getElementById(btn.dataset.open).showModal()));
$$('dialog').forEach(d => {
  d.querySelector('.close').addEventListener('click', () => closePanel(d));
  d.addEventListener('cancel', e => { e.preventDefault(); closePanel(d); });
});

// Desktop-only cursor glow
if (fine && !calm) {
  const ring = document.querySelector('.ring');
  const glow = document.querySelector('.glow');
  addEventListener('pointermove', e => {
    document.body.classList.add('pointer');
    ring.style.transform = glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}
