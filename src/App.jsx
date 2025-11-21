import Nav from './layouts/Nav';
import HeroSection from './layouts/HeroSection';
import ProjectsSection from './layouts/ProjectsSection';
import AboutSection from './layouts/AboutSection';
import SkillsSection from './layouts/SkillsSection';
import ContactSection from './layouts/ContactSection';
import Footer from './layouts/Footer';

export default function App() {
    return (
        <div className="bg-slate-950 text-slate-50 min-h-screen">
            {/* Navigation */}
            <Nav />

            {/* Hero Section */}
            <HeroSection />

            {/* Projects Section */}
            <ProjectsSection />

            {/* About Section */}
            <AboutSection />

            {/* Skills Section */}
            <SkillsSection />

            {/* Contact Section */}
            <ContactSection />

            {/* Footer */}
            <Footer />
        </div>
    );
}
