import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import IntroVeil from './components/IntroVeil';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

const DOCK_SECTIONS = [
  { id: 'home', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

function getIstTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date());
}

function App() {
  const [theme, setTheme] = useState('dark');
  const [lightsOn, setLightsOn] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [istTime, setIstTime] = useState(getIstTime);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const id = setInterval(() => setIstTime(getIstTime()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const targets = DOCK_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const navigateTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className={`app ${lightsOn ? '' : 'lights-off'}`}>
      <IntroVeil />
      <Navbar theme={theme} toggleTheme={toggleTheme} onNavigate={navigateTo} />
      <main>
        <Hero
          istTime={istTime}
          onNavigate={navigateTo}
          lightsOn={lightsOn}
          onToggleLights={() => setLightsOn((prev) => !prev)}
        />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />

      <nav className="dock" aria-label="Section navigation">
        {DOCK_SECTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={activeSection === item.id ? 'is-active' : ''}
            aria-current={activeSection === item.id ? 'true' : undefined}
            onClick={() => navigateTo(item.id)}
          >
            {item.label}
          </button>
        ))}
        <span className="dock__time" aria-label={`Local time in Hyderabad ${istTime} IST`}>
          <span className="pulse" aria-hidden="true" />
          {istTime} IST
        </span>
      </nav>
    </div>
  );
}

export default App;
