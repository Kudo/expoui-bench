import * as React from 'react';

/**
 * Reports the elapsed time from first render to the next animation frame — i.e. the JS
 * commit-to-paint window — via `onMounted`.
 */
export function useMountNotifier(onMounted: (ms: number) => void) {
  const startRef = React.useRef(performance.now());
  React.useEffect(() => {
    const id = requestAnimationFrame(() => {
      onMounted(performance.now() - startRef.current);
    });
    return () => cancelAnimationFrame(id);
  }, [onMounted]);
}
