import { motion } from 'framer-motion';
import type { Section } from '../types/data';

type DotNavigationProps = {
  sections: Section[];
  activeSection: string;
  onNavigate: (id: string) => void;
};

export const DotNavigation = ({ sections, activeSection, onNavigate }: DotNavigationProps) => (
  <div className="fixed right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex lg:right-10">
    {sections.map((section) => {
      const isActive = activeSection === section.id;
      return (
        <button
          key={section.id}
          type="button"
          className="group relative flex h-4 w-4 items-center justify-center"
          aria-label={section.title}
          onClick={() => onNavigate(section.id)}
        >
          <motion.span
            className="absolute h-4 w-4 rounded-full border border-white/30 transition-all duration-300 group-hover:border-primary"
            animate={{ scale: isActive ? 1.2 : 1, opacity: isActive ? 1 : 0.5 }}
          />
          <motion.span
            className="relative h-2 w-2 rounded-full bg-white"
            animate={{ scale: isActive ? 1.1 : 0.9, backgroundColor: isActive ? 'var(--color-primary)' : 'rgba(255,255,255,0.6)' }}
            style={{
              // Provide CSS variable fallback in case theme variables are not defined yet
              ['--color-primary' as string]: '#5e5ce6',
            }}
          />
          <span className="pointer-events-none absolute right-6 min-w-[160px] translate-x-full rounded-full bg-white/10 px-4 py-1 text-xs uppercase tracking-widest text-white/80 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-[calc(100%+16px)] group-hover:opacity-100">
            {section.title}
          </span>
        </button>
      );
    })}
  </div>
);
