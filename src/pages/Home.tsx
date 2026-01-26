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
                    identityValueProp="Architecting systems that scale."
                    bioContext="Lead Architect at Peacock India. I help organizations transform technical complexity into competitive advantage—from shipping zero-downtime migrations to cutting cloud costs by 99%."
                    bioPhilosophy="I don't just write code; I engineer outcomes. I build 'quiet' infrastructure—systems so robust, efficient, and automated that they become invisible profit centers."
                    utilityActions={['LinkedIn', 'Resume']}
                />
                <CaseStudyList cases={CASE_STUDIES} />
                <PhilosophySection />
            </main>
            <Footer />
        </div>
    )
}
