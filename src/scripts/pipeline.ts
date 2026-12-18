import { motionOn } from './motion-state';

/** "Send a bad row": one large gold row runs from a source to the checks and drops out. */
export function initPipeline() {
  const root = document.querySelector<HTMLElement>('[data-pipeline]')!;
  const button = document.querySelector<HTMLButtonElement>('[data-send-bad]')!;
  const status = document.querySelector<HTMLElement>('[data-send-status]')!;
  const sources = ['Ad sales', 'Content', 'Video'];
  let sent = 0;

  button.addEventListener('click', () => {
    const svg = [...root.querySelectorAll<SVGSVGElement>('svg')].find((s) => s.getBoundingClientRect().width > 0)!;
    const i = sent++ % 3;
    const caught = () => {
      status.textContent = `Caught the bad ${sources[i]} row. The reports stay clean.`;
      if (!motionOn()) return;
      svg.querySelector('[data-tray]')!.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 700, easing: 'ease-out' });
    };
    if (!motionOn()) return caught();

    const row = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    row.setAttribute('r', '13');
    row.setAttribute('class', 'bead-sent');
    row.style.offsetPath = `path('${JSON.parse(svg.dataset.bad!)[i]}')`;
    svg.querySelector('[data-sent]')!.append(row);
    status.textContent = `A bad ${sources[i]} row is on its way.`;
    const run = row.animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: 2600, easing: 'cubic-bezier(0.45, 0, 0.4, 1)' });
    run.onfinish = () => { row.remove(); caught(); };
  });
}
