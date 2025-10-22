import { useEffect, useRef } from 'react';

type Section = {
  id: string;
};

type UseSwipeNavigationArgs = {
  sections: Section[];
  activeSection: string;
  onNavigate: (id: string) => void;
  threshold?: number;
};

export const useSwipeNavigation = ({ sections, activeSection, onNavigate, threshold = 80 }: UseSwipeNavigationArgs) => {
  const touchStartY = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  useEffect(() => {
    const handleTouchStart = (event: TouchEvent) => {
      touchStartY.current = event.touches[0].clientY;
    };

    const handleTouchMove = (event: TouchEvent) => {
      touchEndY.current = event.touches[0].clientY;
    };

    const handleTouchEnd = () => {
      if (touchStartY.current === null || touchEndY.current === null) {
        touchStartY.current = null;
        touchEndY.current = null;
        return;
      }

      const deltaY = touchStartY.current - touchEndY.current;

      if (Math.abs(deltaY) > threshold) {
        const ids = sections.map((section) => section.id);
        const currentIndex = ids.indexOf(activeSection);

        if (deltaY > 0 && currentIndex < ids.length - 1) {
          onNavigate(ids[currentIndex + 1]);
        } else if (deltaY < 0 && currentIndex > 0) {
          onNavigate(ids[currentIndex - 1]);
        }
      }

      touchStartY.current = null;
      touchEndY.current = null;
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [activeSection, onNavigate, sections, threshold]);
};
