import { useEffect, useRef, useState } from 'react';

export function useIntersectionObserver(options) {
  const ref = useRef(null);
  const [entry, setEntry] = useState(null);

  useEffect(() => {
    if (!ref.current) return;
    
    const observer = new IntersectionObserver(([ent]) => {
      setEntry(ent);
    }, options);

    observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [ref, options]);

  return [ref, entry];
}