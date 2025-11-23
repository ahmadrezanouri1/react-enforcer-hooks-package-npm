import { useState, useCallback } from 'react';

export function useHover() {
  const [isHovering, setIsHovering] = useState(false);

  const onMouseEnter = useCallback(() => setIsHovering(true), []);
  const onMouseLeave = useCallback(() => setIsHovering(false), []);

  const ref = useCallback(node => {
    if (node) {
      node.addEventListener('mouseenter', onMouseEnter);
      node.addEventListener('mouseleave', onMouseLeave);
    }
  }, [onMouseEnter, onMouseLeave]);

  return [ref, isHovering];
}