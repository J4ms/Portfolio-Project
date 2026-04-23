import './styles/App.css';
import {
  NavigationBar,
  HeroSection,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  CertificationsSection,
  ContactSection,
  Footer,
} from './components';
import { portfolioData } from './data/portfolioData';

function App() {
  return (
    <div className="app">
      <NavigationBar />
      <main style={{ marginTop: '80px' }}>
        <HeroSection
          name={portfolioData.personal.name}
          role={portfolioData.personal.role}
          introduction={portfolioData.personal.introduction}
          profileImage={portfolioData.personal.profileImage}
          resumeUrl={portfolioData.personal.resumeUrl}
          enableTypingAnimation={true}
        />
        <AboutSection about={portfolioData.personal.about} />
        <SkillsSection skills={portfolioData.skills} />
        <ProjectsSection projects={portfolioData.projects} />
        <CertificationsSection certificates={portfolioData.certificates} />
        <ContactSection socialLinks={portfolioData.social} />
      </main>
      <Footer socialLinks={portfolioData.social} />
    </div>
  );
}

export default App;
