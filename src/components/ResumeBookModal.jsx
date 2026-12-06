import { useState, useEffect, useCallback } from 'react';
import { resumeData } from '../data/resumeData';
import Signature from './Signature';
import profilePic from '../01.jpg';

const TOTAL_SHEETS = 4;

const ResumeBookModal = ({ open, onClose }) => {
  const [flipped, setFlipped] = useState(0);
  const [singlePage, setSinglePage] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 760
  );

  useEffect(() => {
    const onResize = () => setSinglePage(window.innerWidth < 760);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const goNext = useCallback(() => {
    setFlipped((prev) => Math.min(TOTAL_SHEETS, prev + 1));
  }, []);

  const goPrev = useCallback(() => {
    setFlipped((prev) => Math.max(0, prev - 1));
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, goNext, goPrev]);

  if (!open) return null;

  const spreadLabel =
    flipped === 0
      ? 'Cover'
      : flipped === TOTAL_SHEETS
        ? 'Back Cover'
        : `Pages ${flipped * 2 - 1}–${flipped * 2}`;

  const bookTransform = singlePage
    ? 'none'
    : flipped === 0
      ? 'translateX(-25%)'
      : flipped === TOTAL_SHEETS
        ? 'translateX(25%)'
        : 'translateX(0%)';

  const handleSheetClick = (index) => {
    if (index < flipped) {
      goPrev();
    } else {
      goNext();
    }
  };

  return (
    <div
      className="book-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Résumé Book"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="book-stage">
        <div
          className={`book ${singlePage ? 'book--single' : ''} ${
            flipped === TOTAL_SHEETS ? 'book--end' : ''
          }`}
          style={{ transform: bookTransform }}
        >
          {/* Sheet 0: Front Cover / Page 01 (Profile) */}
          <div
            className={`sheet ${flipped > 0 ? 'sheet--flipped' : ''}`}
            style={{ zIndex: flipped > 0 ? 1 : 4 }}
            onClick={() => handleSheetClick(0)}
          >
            <div className="face face--front face--cover">
              <div className="cover">
                <span className="cover__eyebrow">Résumé · 2026</span>
                <div className="cover__sig">
                  <Signature />
                </div>
                <p>Full Stack Developer</p>
                <span className="cover__foot">
                  JAVA · SPRING BOOT · MERN · HYDERABAD
                </span>
                <span className="cover__hint">Click page or use → to open</span>
              </div>
            </div>

            <div className="face face--back">
              <div className="pg">
                <div className="pg__head">
                  <span>Profile</span>
                  <span>01</span>
                </div>
                <div className="pg__body">
                  <div className="pg__about">
                    <div className="pg__photo">
                      <img src={profilePic} alt={resumeData.personalInfo.name} />
                    </div>
                    <div>
                      <h4>{resumeData.personalInfo.name}</h4>
                      <p className="pg__muted">
                        Full Stack Developer · {resumeData.personalInfo.location}
                      </p>
                    </div>
                  </div>
                  <p>{resumeData.summary}</p>
                  <p className="pg__muted">
                    Languages: {resumeData.languages.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sheet 1: Page 02 (Experience) / Page 03 (Impact & Projects) */}
          <div
            className={`sheet ${flipped > 1 ? 'sheet--flipped' : ''}`}
            style={{ zIndex: flipped > 1 ? 2 : 3 }}
            onClick={() => handleSheetClick(1)}
          >
            <div className="face face--front">
              <div className="pg">
                <div className="pg__head">
                  <span>Experience</span>
                  <span>02</span>
                </div>
                <div className="pg__body">
                  {resumeData.experience.map((exp) => (
                    <div key={exp.id}>
                      <h5>{exp.duration}</h5>
                      <h4>{exp.role}</h4>
                      <p className="pg__muted">
                        {exp.company} · {exp.project}
                      </p>
                      <ul style={{ marginTop: '4px' }}>
                        {exp.description.slice(0, 3).map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="face face--back">
              <div className="pg">
                <div className="pg__head">
                  <span>Impact &amp; Projects</span>
                  <span>03</span>
                </div>
                <div className="pg__body">
                  <div className="pg__metrics">
                    {resumeData.metrics.map((m) => (
                      <div key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pg__cases" style={{ display: 'grid', gap: '8px' }}>
                    {resumeData.projects.map((p) => (
                      <div key={p.id}>
                        <b>{p.tag}</b>
                        <p>
                          <strong>{p.title}:</strong> {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sheet 2: Page 04 (Skills) / Page 05 (Education & Certification) */}
          <div
            className={`sheet ${flipped > 2 ? 'sheet--flipped' : ''}`}
            style={{ zIndex: flipped > 2 ? 3 : 2 }}
            onClick={() => handleSheetClick(2)}
          >
            <div className="face face--front">
              <div className="pg">
                <div className="pg__head">
                  <span>Skills</span>
                  <span>04</span>
                </div>
                <div className="pg__body">
                  {resumeData.skills.map((group) => (
                    <div className="pg__skill" key={group.group}>
                      <h5>{group.group}</h5>
                      <p>{group.items.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="face face--back">
              <div className="pg">
                <div className="pg__head">
                  <span>Education</span>
                  <span>05</span>
                </div>
                <div className="pg__body">
                  {resumeData.education.map((edu) => (
                    <div className="pg__edu" key={edu.id}>
                      <h5>
                        {edu.duration} {edu.percentage ? `· ${edu.percentage}` : ''}
                      </h5>
                      <p>
                        <strong>{edu.degree}</strong>
                      </p>
                      <p className="pg__muted">
                        {edu.college}
                        {edu.university ? `, ${edu.university}` : ''}
                      </p>
                    </div>
                  ))}
                  {resumeData.certifications.map((cert) => (
                    <div className="pg__award" key={cert.id}>
                      Certified: {cert.title} — {cert.provider}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sheet 3: Page 06 (Contact) / Back Cover */}
          <div
            className={`sheet ${flipped > 3 ? 'sheet--flipped' : ''}`}
            style={{ zIndex: flipped > 3 ? 4 : 1 }}
            onClick={() => handleSheetClick(3)}
          >
            <div className="face face--front">
              <div className="pg">
                <div className="pg__head">
                  <span>Contact</span>
                  <span>06</span>
                </div>
                <div className="pg__body">
                  <h4>Get in touch</h4>
                  <p className="pg__muted">
                    Seeking an entry-level Full Stack Developer role to build scalable,
                    high-impact software systems.
                  </p>
                  <ul className="pg__contact">
                    <li>
                      <span>Email</span>
                      <a
                        href={`mailto:${resumeData.personalInfo.email}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {resumeData.personalInfo.email}
                      </a>
                    </li>
                    <li>
                      <span>Phone</span>
                      <a
                        href={`tel:${resumeData.personalInfo.phone}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {resumeData.personalInfo.phone}
                      </a>
                    </li>
                    <li>
                      <span>Location</span>
                      <span>{resumeData.personalInfo.location}</span>
                    </li>
                    <li>
                      <span>LinkedIn</span>
                      <a
                        href={resumeData.personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        in/bairisaikumar
                      </a>
                    </li>
                    <li>
                      <span>GitHub</span>
                      <a
                        href={resumeData.personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        BAIRISAIKUMAR
                      </a>
                    </li>
                  </ul>
                  <a
                    href="/resume.docx"
                    download="BAIRI_SAIKUMAR_RESUME.docx"
                    className="btn btn--sm pg__dl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Download Résumé (.docx) ↓
                  </a>
                </div>
              </div>
            </div>

            <div className="face face--back face--cover">
              <div className="cover cover--back">
                <span className="cover__eyebrow">Finis</span>
                <div className="cover__sig">
                  <Signature />
                </div>
                <p>Built with craft in Hyderabad.</p>
                <span className="cover__foot">© 2026 {resumeData.personalInfo.name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Book Controls Bar */}
        <div className="book-ui">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={goPrev}
            disabled={flipped === 0}
            aria-label="Previous page"
          >
            ←
          </button>
          <span>{spreadLabel}</span>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={goNext}
            disabled={flipped === TOTAL_SHEETS}
            aria-label="Next page"
          >
            →
          </button>
          <a
            href="/resume.docx"
            download="BAIRI_SAIKUMAR_RESUME.docx"
            className="btn btn--sm"
          >
            DOCX ↓
          </a>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onClose}
          >
            Close ✕
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeBookModal;
