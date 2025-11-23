import { useEffect, useRef } from 'react';

export function useTimeout(callback, delay) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;
    
    const handler = setTimeout(() => savedCallback.current(), delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [delay]);
}