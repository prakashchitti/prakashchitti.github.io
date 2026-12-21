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
  if (d.classList.contains('closing')) return;
  d.classList.add('closing');
  setTimeout(() => { d.close(); d.classList.remove('closing'); }, calm ? 0 : 240);
}
$$('[data-open]').forEach(btn => btn.addEventListener('click', () =>
  document.getElementById(btn.dataset.open).showModal()));
$$('dialog').forEach(d => {
  d.querySelector('.close').addEventListener('click', () => closePanel(d));
  d.addEventListener('click', e => {
    const r = d.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (e.target === d && outside) closePanel(d);
  });
  d.addEventListener('cancel', e => { e.preventDefault(); closePanel(d); });
});

// Desktop-only 3D tilt and cursor glow
if (fine && !calm) {
  const ring = document.querySelector('.ring');
  const glow = document.querySelector('.glow');
  addEventListener('pointermove', e => {
    document.body.classList.add('pointer');
    ring.style.transform = glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    ring.classList.toggle('big', !!e.target.closest('a, button'));
  });
  $$('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg)`;
      el.style.setProperty('--x', `${x * 100}%`);
      el.style.setProperty('--y', `${y * 100}%`);
    });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });
}
