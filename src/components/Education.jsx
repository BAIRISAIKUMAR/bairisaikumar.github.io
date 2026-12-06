import { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';

const STOPS = [
  { x: 58, y: 205 },
  { x: 168, y: 120 },
  { x: 292, y: 168 },
  { x: 416, y: 74 },
  { x: 540, y: 125 }
];

const ROAD_PATH =
  'M 58 205 C 110 155, 130 115, 168 120 C 215 126, 248 174, 292 168 C 345 160, 372 78, 416 74 C 465 70, 502 108, 540 125';

const Education = () => {
  const milestones = [
    ...[...resumeData.education].reverse(),
    ...resumeData.certifications.map((cert) => ({
      id: `cert-${cert.id}`,
      year: 'Cert',
      badge: 'Certification',
      degree: cert.title,
      university: cert.provider,
      college: 'Hyderabad',
      takeaway: cert.description
    }))
  ];
  const [activeIndex, setActiveIndex] = useState(milestones.length - 1);
  const current = milestones[activeIndex];

  return (
    <section id="education" className="section">
      <div className="section__head">
        <span className="eyebrow">Journey &amp; Education</span>
        <h2>How I got here.</h2>
        <p>Click any stop along the path to explore each academic milestone and certification.</p>
      </div>

      <motion.div
        className="roadmap-box"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="roadmap__detail">
          <div className="roadmap__year">{current.year}</div>
          <span className="roadmap__tag">{current.badge}</span>
          <h3>{current.degree}</h3>
          <p className="roadmap__place">
            {current.college}
            {current.university ? ` · ${current.university}` : ''}
          </p>
          <p className="roadmap__takeaway">{current.takeaway}</p>

          <div className="roadmap__nav">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              disabled={activeIndex === 0}
            >
              ← Earlier
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setActiveIndex((i) => Math.min(milestones.length - 1, i + 1))}
              disabled={activeIndex === milestones.length - 1}
            >
              Next →
            </button>
          </div>
        </div>

        <svg
          className="roadmap__svg"
          viewBox="0 0 600 265"
          role="img"
          aria-label="Interactive education journey roadmap"
        >
          <defs>
            <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7aa8ff" />
              <stop offset="100%" stopColor="#f2a65a" />
            </linearGradient>
          </defs>

          <path className="road road--bed" d={ROAD_PATH} />
          <path className="road road--dash" d={ROAD_PATH} />
          <path
            className="road road--lit"
            d={ROAD_PATH}
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - (activeIndex / (milestones.length - 1)) * 100}
            style={{ transition: 'stroke-dashoffset 0.55s cubic-bezier(0.2, 0.8, 0.2, 1)' }}
          />

          {milestones.map((item, idx) => {
            const pt = STOPS[idx] || STOPS[STOPS.length - 1];
            const isOn = idx <= activeIndex;
            const isNow = idx === activeIndex;
            return (
              <g
                key={item.id}
                className={`stop ${isOn ? 'stop--on' : ''} ${isNow ? 'stop--now' : ''}`}
                onClick={() => setActiveIndex(idx)}
                tabIndex={0}
                role="button"
                aria-label={`${item.year} ${item.degree}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveIndex(idx);
                }}
              >
                <circle className="stop__halo" cx={pt.x} cy={pt.y} r="22" />
                <circle className="stop__dot" cx={pt.x} cy={pt.y} r="9" />
                <text
                  className="stop__year"
                  x={pt.x}
                  y={pt.y - 20}
                  textAnchor="middle"
                >
                  {item.year}
                </text>
              </g>
            );
          })}
        </svg>
      </motion.div>
    </section>
  );
};

export default Education;
