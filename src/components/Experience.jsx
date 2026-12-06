import { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';

const CaseCard = ({ exp, index }) => {
  const [expanded, setExpanded] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const selectedNode = exp.pipeline[activeStep] || exp.pipeline[0];

  return (
    <motion.article
      className="case"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <div className="case__meta">
        <span className="eyebrow">{exp.duration}</span>
        <h3>{exp.role}</h3>
        <div className="case__company">{exp.company} · {exp.project}</div>
        <p className="case__summary">{exp.summary}</p>
        <div className="chips">
          {exp.technologies.map((tech) => (
            <span key={tech} className="chip">{tech}</span>
          ))}
        </div>
      </div>

      <div>
        <div className="pipe" aria-label={`${exp.company} interactive flow`}>
          {exp.pipeline.map((node, i) => (
            <div className="pipe__step" key={node.label}>
              <button
                type="button"
                className={`pipe__node pipe__node--${node.tone} ${activeStep === i ? 'is-selected' : ''}`}
                onClick={() => setActiveStep(i)}
                aria-pressed={activeStep === i}
              >
                {node.label}
              </button>
              {i < exp.pipeline.length - 1 && (
                <div className="pipe__link" aria-hidden="true">
                  <i />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="pipe__explain">
          <span>Step {activeStep + 1} · {selectedNode.label}</span>
          <p>{selectedNode.detail}</p>
        </div>
      </div>

      <button
        type="button"
        className="case__toggle"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <span>{expanded ? '−' : '+'}</span>
        {expanded ? 'Hide detailed checklist' : 'Read detailed checklist'}
      </button>

      {expanded && (
        <div className="case__detail">
          <ul>
            {exp.description.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      )}
    </motion.article>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="section__head">
        <span className="eyebrow">Work Experience</span>
        <h2>Where I&apos;ve built real software.</h2>
        <p>
          Two hands-on internships across MERN and Java Spring Boot. Click any step in a
          flow diagram to see how each layer works.
        </p>
      </div>

      <div className="cases">
        {resumeData.experience.map((exp, index) => (
          <CaseCard key={exp.id} exp={exp} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
