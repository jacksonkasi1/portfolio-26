import { HeroSection } from './components/HeroSection';
import { CaseStudyList, type CaseStudy } from './components/CaseStudyList';
import { AboutSection } from './components/AboutSection';

const SAMPLE_CASES: CaseStudy[] = [
  {
    id: '1',
    domain: 'Fintech / Enterprise',
    title: 'Redesigning the reconciliation workflow for high-volume traders',
    supporting: 'Automating manual matching processes to reduce errors and settlement time by 40%.',
    link: '/case/fintech-reconciliation'
  },
  {
    id: '2',
    domain: 'Healthcare / B2B',
    title: 'Unified patient data view for emergency response teams',
    supporting: 'Aggregating fragmented medical records into a scannable, real-time interface for critical care contexts.',
    link: '/case/healthcare-dashboard'
  },
  {
    id: '3',
    domain: 'Developer Tools',
    title: 'CLI-first cloud infrastructure provisioning',
    supporting: 'Reducing context switching for DevOps engineers by bringing GUI capabilities directly into the terminal.',
    link: '/case/devtools-cli'
  }
];

import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection
        anchorVisible={true}
        identityName="Elena Ross."
        identityValueProp="Simplifying data for decision makers."
        bioContext="Principal Product Designer based in Seattle. Currently leading the enterprise platform team at Nexus, simplifying complex workflows for technical users."
        bioPhilosophy="I believe clarity drives efficiency. Good design should be invisible, relying on established patterns and thoughtful hierarchy to help users focus on their data rather than the interface."
        utilityActions={['LinkedIn', 'Resume']}
      />
      <CaseStudyList cases={SAMPLE_CASES} />
      <AboutSection />
      <Footer />
    </div>
  )
}
export default App
