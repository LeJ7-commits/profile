import { ribbonPath } from './ribbon-path';
import { motionOn, onMotion } from './motion-state';

const STEP = 4800;

/** Moves through the results by itself until the visitor picks one. */
export function initRibbon() {
  const root = document.querySelector<HTMLElement>('[data-ribbon]')!;
  const shape = root.querySelector<HTMLElement>('[data-ribbon-shape]')!;
  const before = root.querySelector<HTMLElement>('[data-ribbon-before]')!;
  const after = root.querySelector<HTMLElement>('[data-ribbon-after]')!;
  const afterBox = root.querySelector<HTMLElement>('[data-ribbon-after-box]')!;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-result]')];
  root.style.setProperty('--ribbon-step', `${STEP}ms`);

  let index = 0;
  let picked = false;
  let visible = false;
  let hover = false;
  let focus = false;

  const show = (i: number) => {
    index = i;
    const b = buttons[i];
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    shape.style.clipPath = ribbonPath(Number(b.dataset.left));
    afterBox.style.setProperty('--left', b.dataset.left!);
    before.textContent = b.dataset.before!;
    after.textContent = b.dataset.after!;
    if (motionOn()) {
      for (const el of [before, after]) {
        el.animate([{ opacity: 0, transform: 'translateY(40%)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: 'cubic-bezier(0.19, 1, 0.22, 1)' });
      }
    }
  };
  const sync = () => {
    root.dataset.auto = String(!picked && motionOn());
    root.dataset.hold = String(!visible || hover || focus);
  };

  // The timer line is the clock: when it is full, the next result shows.
  root.addEventListener('animationend', (e) => {
    if (e.target instanceof HTMLElement && e.target.dataset.result && !picked) show((index + 1) % buttons.length);
  });
  buttons.forEach((b, i) => b.addEventListener('click', () => { picked = true; show(i); sync(); }));
  root.addEventListener('pointerover', (e) => { hover = !!(e.target as Element).closest('.result'); sync(); });
  root.addEventListener('pointerleave', () => { hover = false; sync(); });
  root.addEventListener('focusin', (e) => { focus = (e.target as Element).matches(':focus-visible'); sync(); });
  root.addEventListener('focusout', () => { focus = false; sync(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.35 }).observe(root);
  onMotion(sync);
  sync();
}
