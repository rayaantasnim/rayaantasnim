import { type CSSProperties, type MouseEvent } from 'react';

export function useSpotlightPointer(accentHex = '#38BDF8') {
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const py = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    el.style.setProperty('--mouse-x', `${px.toFixed(2)}%`);
    el.style.setProperty('--mouse-y', `${py.toFixed(2)}%`);
  };

  const spotlightStyle = {
    '--spotlight-color': accentHex,
  } as CSSProperties;

  return { onMouseMove, spotlightStyle };
}
