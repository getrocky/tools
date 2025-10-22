import { useCallback, useEffect } from 'react';

type Section = {
  id: string;
};

type UseKeyNavigationArgs = {
  sections: Section[];
  activeSection: string;
  onNavigate: (id: string) => void;
};

const getNextSection = (sections: Section[], activeSection: string) => {
  const ids = sections.map((section) => section.id);
  const currentIndex = ids.indexOf(activeSection);
  if (currentIndex === -1) {
    return ids[0];
  }
  return ids[Math.min(currentIndex + 1, ids.length - 1)];
};

const getPreviousSection = (sections: Section[], activeSection: string) => {
  const ids = sections.map((section) => section.id);
  const currentIndex = ids.indexOf(activeSection);
  if (currentIndex === -1) {
    return ids[0];
  }
  return ids[Math.max(currentIndex - 1, 0)];
};

export const useKeyNavigation = ({ sections, activeSection, onNavigate }: UseKeyNavigationArgs) => {
  const handleNavigation = useCallback(
    (event: KeyboardEvent) => {
      const { key, shiftKey } = event;
      const navigationKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'];

      if (!navigationKeys.includes(key)) {
        return;
      }

      event.preventDefault();

      if (key === 'ArrowDown' || key === 'PageDown' || (key === ' ' && !shiftKey)) {
        const nextSection = getNextSection(sections, activeSection);
        onNavigate(nextSection);
      } else if (key === 'ArrowUp' || key === 'PageUp' || (key === ' ' && shiftKey)) {
        const previousSection = getPreviousSection(sections, activeSection);
        onNavigate(previousSection);
      } else if (key === 'Home') {
        onNavigate(sections[0]?.id ?? '');
      } else if (key === 'End') {
        onNavigate(sections[sections.length - 1]?.id ?? '');
      }
    },
    [activeSection, onNavigate, sections],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleNavigation, { passive: false });
    return () => {
      window.removeEventListener('keydown', handleNavigation);
    };
  }, [handleNavigation]);
};
