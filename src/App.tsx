import { HeroSection } from './components/HeroSection';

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
    </div>
  )
}
export default App
