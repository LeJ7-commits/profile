/**
 * One switch for all motion: <html data-motion="on|off">. The inline script in
 * Base.astro sets it from prefers-reduced-motion before first paint; the pause
 * button in the nav flips it.
 */
export const motionOn = () => document.documentElement.dataset.motion !== 'off';
export const onMotion = (fn: () => void) => document.addEventListener('motionchange', fn);
export function setMotion(on: boolean) {
  document.documentElement.dataset.motion = on ? 'on' : 'off';
  document.dispatchEvent(new Event('motionchange'));
}
