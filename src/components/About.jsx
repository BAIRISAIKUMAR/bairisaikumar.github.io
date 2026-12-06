import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Database, Cpu } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const ICONS = {
  frontend: Layout,
  backend: Database,
  ai: Cpu
};

const About = () => {
  const [selectedId, setSelectedId] = useState(resumeData.aboutPillars[0].id);
  const activePillar =
    resumeData.aboutPillars.find((p) => p.id === selectedId) || resumeData.aboutPillars[0];

  return (
    <>
      <section className="metrics" aria-label="Highlights at a glance">
        {resumeData.metrics.map((m) => (
          <div className="metric" key={m.label}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </section>

      <section id="about" className="section">
        <div className="section__head">
          <span className="eyebrow">About Me</span>
          <h2>I turn ideas into fast, dependable web software.</h2>
          <p>
            Click any focus area on the right to see how I put it to work in real projects.
          </p>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div style={{ display: 'grid', gap: '16px' }}>
              <span className="eyebrow">In Plain Words</span>
              <p>{resumeData.summary}</p>
            </div>

            <div className="about-proof">
              <span>Where I used this · {activePillar.title}</span>
              <p>{activePillar.proof}</p>
            </div>

            <div className="chips">
              <span className="chip">{resumeData.personalInfo.location}</span>
              {resumeData.languages.map((lang) => (
                <span key={lang} className="chip">{lang}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-pillars"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            {resumeData.aboutPillars.map((item) => {
              const Icon = ICONS[item.id] || Layout;
              const isSelected = item.id === activePillar.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  className={`pillar ${isSelected ? 'pillar--active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                >
                  <div className="pillar__icon">
                    <Icon size={18} strokeWidth={1.6} />
                  </div>
                  <div>
                    <span className="pillar__tag">{item.tagline}</span>
                    <h3>{item.title}</h3>
                    <p>{item.plain}</p>
                  </div>
                  <span className="pillar__arrow" aria-hidden="true">
                    {isSelected ? '●' : '→'}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
