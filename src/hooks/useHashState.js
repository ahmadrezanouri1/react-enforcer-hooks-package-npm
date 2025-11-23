import { useState, useEffect } from 'react';

export function useHashState(key) {
  const [value, setValue] = useState(() => window.location.hash.substring(1) === key);

  useEffect(() => {
    const handleHashChange = () => {
      setValue(window.location.hash.substring(1) === key);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [key]);

  const setHash = (newValue) => {
    if (newValue) {
      window.location.hash = key;
    } else {
      window.location.hash = '';
    }
    setValue(newValue);
  };

  return [value, setHash];
}