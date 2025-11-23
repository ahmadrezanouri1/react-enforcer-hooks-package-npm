import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

const prefersDarkMode = () =>
  window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

export function useDarkMode() {
  const [isEnabled, setIsEnabled] = useLocalStorage('dark-mode-enabled', prefersDarkMode());

  useEffect(() => {
    const className = 'dark';
    const body = window.document.body;

    if (isEnabled) {
      body.classList.add(className);
    } else {
      body.classList.remove(className);
    }
  }, [isEnabled]);

  return [isEnabled, setIsEnabled];
}