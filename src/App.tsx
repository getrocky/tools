import { DotNavigation } from './components/DotNavigation';
import { PresenterControls } from './components/PresenterControls';
import { useSectionObserver } from './hooks/useSectionObserver';
import { useKeyNavigation } from './hooks/useKeyNavigation';
import { useSwipeNavigation } from './hooks/useSwipeNavigation';
import { CoverSection } from './sections/CoverSection';
import { BusinessOverviewSection } from './sections/BusinessOverviewSection';
import { VerticalComparisonSection } from './sections/VerticalComparisonSection';
import { HorizontalComparisonSection } from './sections/HorizontalComparisonSection';
import { BusinessChallengesSection } from './sections/BusinessChallengesSection';
import { TeamCollaborationSection } from './sections/TeamCollaborationSection';
import { OptimizerCareerSection } from './sections/OptimizerCareerSection';
import { TeamGrowthSection } from './sections/TeamGrowthSection';
import { PersonalReflectionSection } from './sections/PersonalReflectionSection';
import { EndSection } from './sections/EndSection';

const sections = [
  { id: 'cover', title: '封面' },
  { id: 'overview', title: '业务概览' },
  { id: 'vertical-comparison', title: '纵向对比' },
  { id: 'horizontal-comparison', title: '横向对比' },
  { id: 'business-challenges', title: '业务难点' },
  { id: 'team-collaboration', title: '团队协作' },
  { id: 'optimizer-career', title: '职业发展' },
  { id: 'team-growth', title: '团队成长' },
  { id: 'personal-reflection', title: '个人反思' },
  { id: 'end', title: '结束' },
];

function App() {
  const { activeSection, scrollToSection } = useSectionObserver({ sections });

  useKeyNavigation({ sections, activeSection, onNavigate: scrollToSection });
  useSwipeNavigation({ sections, activeSection, onNavigate: scrollToSection });

  return (
    <div className="overflow-x-hidden">
      <PresenterControls />
      <DotNavigation sections={sections} activeSection={activeSection} onNavigate={scrollToSection} />
      <CoverSection />
      <BusinessOverviewSection />
      <VerticalComparisonSection />
      <HorizontalComparisonSection />
      <BusinessChallengesSection />
      <TeamCollaborationSection />
      <OptimizerCareerSection />
      <TeamGrowthSection />
      <PersonalReflectionSection />
      <EndSection />
    </div>
  );
}

export default App;
