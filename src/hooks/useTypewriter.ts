import { useEffect, useState } from 'react';

export function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
    if (!text.length) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setIndex((prev) => {
          const next = prev + 1;
          if (next >= text.length) {
            if (intervalId !== undefined) {
              clearInterval(intervalId);
            }
            return text.length;
          }
          return next;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        clearInterval(intervalId);
      }
    };
  }, [text, speed, startDelay]);

  return {
    displayed: text.slice(0, index),
    done: index >= text.length,
  };
}
