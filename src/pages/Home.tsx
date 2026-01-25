import { HeroSection } from '../components/HeroSection';
import { CaseStudyList } from '../components/CaseStudyList';
import { PhilosophySection } from '../components/PhilosophySection';
import { Footer } from '../components/Footer';
import { CASE_STUDIES } from '../data/case-studies';
import { NavBar } from '../components/NavBar';

export function Home() {
    return (
        <div className="min-h-screen">
            <NavBar />
            <main>
                <HeroSection
                    anchorVisible={true}
                    identityName="Jackson Kasi."
                    identityValueProp="Simplifying data for decision makers."
                    bioContext="Principal Product Designer based in Seattle. Currently leading the enterprise platform team at Nexus, simplifying complex workflows for technical users."
                    bioPhilosophy="I believe clarity drives efficiency. Good design should be invisible, relying on established patterns and thoughtful hierarchy to help users focus on their data rather than the interface."
                    utilityActions={['LinkedIn', 'Resume']}
                />
                <CaseStudyList cases={CASE_STUDIES} />
                <PhilosophySection />
            </main>
            <Footer />
        </div>
    )
}
