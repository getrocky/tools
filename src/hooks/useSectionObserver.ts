import { useEffect, useMemo, useState } from 'react';

type Section = {
  id: string;
};

type UseSectionObserverArgs = {
  sections: Section[];
  rootMargin?: string;
  threshold?: number;
};

type UseSectionObserverReturn = {
  activeSection: string;
  scrollToSection: (id: string) => void;
};

export const useSectionObserver = (
  { sections, rootMargin = '-30% 0px -30% 0px', threshold = 0.35 }: UseSectionObserverArgs,
): UseSectionObserverReturn => {
  const sectionIds = useMemo(() => sections.map((section) => section.id), [sections]);
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const { id } = entry.target as HTMLElement;
            if (sectionIds.includes(id)) {
              setActiveSection(id);
            }
          }
        });
      },
      {
        root: null,
        rootMargin,
        threshold,
      },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
      observer.disconnect();
    };
  }, [rootMargin, sectionIds, threshold]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return {
    activeSection,
    scrollToSection,
  };
};
