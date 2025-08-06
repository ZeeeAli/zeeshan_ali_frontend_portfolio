import Header from './components/Header';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import WorkExperience from './components/WorkExperience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Certifications from './components/Certifications';
function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <TechStack />
      <WorkExperience />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
    </div>
  );
}
export default App;