/**
 * Page motion, framework-free. Every effect is progressive enhancement: the content
 * is final and readable without JS, and stops when <html data-motion> is "off".
 */
import { motionOn } from './motion-state';

/* Blocks and word-rise headings come in once, as they are scrolled to. */
function initReveals() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  document.querySelectorAll<HTMLElement>('.reveal, [data-split]').forEach((el) => io.observe(el));
}

/* Pills lean toward a fine pointer. */
function initMagnetic() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('.pill').forEach((el) => {
    el.classList.add('is-magnetic');
    el.addEventListener('pointermove', (e) => {
      if (!motionOn()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(2)}px`);
      el.style.setProperty('--my', `${(((e.clientY - r.top) / r.height - 0.5) * 10).toFixed(2)}px`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
    });
  });
}

/* Diagrams rest while they are off-screen. */
function initFlows() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.toggleAttribute('data-rest', !e.isIntersecting);
  });
  document.querySelectorAll('.flow, .aurora-wash').forEach((el) => io.observe(el));
}

export function initMotion() {
  initReveals();
  initMagnetic();
  initFlows();
}
