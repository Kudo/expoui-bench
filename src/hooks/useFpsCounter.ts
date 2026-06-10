import * as React from 'react';

/** Tracks JS-thread frame rate by counting animation frames over each one-second window. */
export function useFpsCounter() {
  const [fps, setFps] = React.useState(0);
  React.useEffect(() => {
    let rafId = 0;
    let frames = 0;
    let last = performance.now();
    const loop = () => {
      frames++;
      const now = performance.now();
      const elapsed = now - last;
      if (elapsed >= 1000) {
        setFps(Math.round((frames * 1000) / elapsed));
        frames = 0;
        last = now;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);
  return fps;
}
