import { useState, useRef } from 'react';
import { Send } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa6';
import { resumeData } from '../data/resumeData';
import Signature from './Signature';
import ResumeBookModal from './ResumeBookModal';
import profilePic from '../01.jpg';

const INITIAL_POSITIONS = {
  book: { x: 5, y: 12, rot: -4, z: 3 },
  polaroid: { x: 38, y: 6, rot: 4, z: 2 },
  biz: { x: 48, y: 42, rot: -3, z: 4 },
  stamp: { x: 38, y: 64, rot: 8, z: 3 },
  sticker: { x: 74, y: 12, rot: -6, z: 3 },
  note: { x: 68, y: 62, rot: 3, z: 5 }
};

const InteractiveDesk = ({ onOpenBook, onSwitchToForm }) => {
  const surfaceRef = useRef(null);
  const [items, setItems] = useState(INITIAL_POSITIONS);
  const [topZ, setTopZ] = useState(6);
  const dragRef = useRef(null);
  const movedRef = useRef(false);

  const handlePointerDown = (key, e) => {
    if (e.target.closest('a, button.note-btn')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    movedRef.current = false;
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    const rect = surfaceRef.current.getBoundingClientRect();
    dragRef.current = {
      key,
      startX: e.clientX,
      startY: e.clientY,
      origX: items[key].x,
      origY: items[key].y,
      width: rect.width,
      height: rect.height
    };
    setItems((prev) => ({
      ...prev,
      [key]: { ...prev[key], z: nextZ }
    }));
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const { key, startX, startY, origX, origY, width, height } = dragRef.current;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 5) {
      movedRef.current = true;
    }
    const dx = ((e.clientX - startX) / width) * 100;
    const dy = ((e.clientY - startY) / height) * 100;
    const clampedX = Math.max(0, Math.min(72, origX + dx));
    const clampedY = Math.max(0, Math.min(72, origY + dy));
    setItems((prev) => ({
      ...prev,
      [key]: { ...prev[key], x: clampedX, y: clampedY }
    }));
  };

  const handlePointerUp = (key) => {
    const wasMoved = movedRef.current;
    dragRef.current = null;
    if (key === 'book' && !wasMoved) {
      onOpenBook();
    }
  };

  return (
    <div
      ref={surfaceRef}
      className="desk-surface"
      onPointerMove={handlePointerMove}
      onPointerUp={() => handlePointerUp(null)}
      onPointerCancel={() => handlePointerUp(null)}
      aria-label="Interactive desk with 3D résumé book, portrait, and links"
    >
      {/* 3D Hardcover Résumé Book */}
      <div
        className="desk-item dbook"
        role="button"
        tabIndex={0}
        aria-label="Open interactive résumé book"
        onPointerDown={(e) => handlePointerDown('book', e)}
        onPointerUp={() => handlePointerUp('book')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onOpenBook();
        }}
        style={{
          left: `${items.book.x}%`,
          top: `${items.book.y}%`,
          transform: `rotate(${items.book.rot}deg)`,
          zIndex: items.book.z,
          cursor: 'pointer'
        }}
      >
        <div className="dbook__body">
          <span className="dbook__pages" aria-hidden="true" />
          <span className="dbook__spine" aria-hidden="true">
            <i>RÉSUMÉ · 2026</i>
          </span>
          <span className="dbook__ribbon" aria-hidden="true" />
          <div className="dbook__cover">
            <span className="dbook__label">Résumé · 2026</span>
            <div className="dbook__sig">
              <Signature />
            </div>
            <span className="dbook__role">Full Stack Developer</span>
            <span className="dbook__cta">Open the book ↗</span>
          </div>
        </div>
      </div>

      {/* Polaroid Photo */}
      <div
        className="desk-item polaroid"
        onPointerDown={(e) => handlePointerDown('polaroid', e)}
        style={{
          left: `${items.polaroid.x}%`,
          top: `${items.polaroid.y}%`,
          transform: `rotate(${items.polaroid.rot}deg)`,
          zIndex: items.polaroid.z
        }}
      >
        <div className="polaroid__img">
          <img src={profilePic} alt={resumeData.personalInfo.name} draggable={false} />
        </div>
        <span>Hyderabad, 2026</span>
      </div>

      {/* Business Card */}
      <div
        className="desk-item biz"
        onPointerDown={(e) => handlePointerDown('biz', e)}
        style={{
          left: `${items.biz.x}%`,
          top: `${items.biz.y}%`,
          transform: `rotate(${items.biz.rot}deg)`,
          zIndex: items.biz.z
        }}
      >
        <div>
          <div style={{ width: '130px', color: '#f4efe6', marginBottom: '4px' }}>
            <Signature />
          </div>
          <div className="biz__role">Full Stack Developer</div>
        </div>
        <a href={`mailto:${resumeData.personalInfo.email}`} className="biz__mail">
          {resumeData.personalInfo.email}
        </a>
      </div>

      {/* LinkedIn Stamp */}
      <a
        href={resumeData.personalInfo.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="desk-item stamp"
        onPointerDown={(e) => handlePointerDown('stamp', e)}
        style={{
          left: `${items.stamp.x}%`,
          top: `${items.stamp.y}%`,
          transform: `rotate(${items.stamp.rot}deg)`,
          zIndex: items.stamp.z
        }}
        aria-label="LinkedIn profile"
      >
        <span className="stamp__in">in</span>
        <span className="stamp__txt">LinkedIn</span>
      </a>

      {/* GitHub Sticker */}
      <a
        href={resumeData.personalInfo.github}
        target="_blank"
        rel="noopener noreferrer"
        className="desk-item sticker"
        onPointerDown={(e) => handlePointerDown('sticker', e)}
        style={{
          left: `${items.sticker.x}%`,
          top: `${items.sticker.y}%`,
          transform: `rotate(${items.sticker.rot}deg)`,
          zIndex: items.sticker.z
        }}
        aria-label="GitHub profile"
      >
        <Github size={22} />
        <span>GitHub</span>
      </a>

      {/* Yellow Sticky Note */}
      <div
        className="desk-item note"
        onPointerDown={(e) => handlePointerDown('note', e)}
        style={{
          left: `${items.note.x}%`,
          top: `${items.note.y}%`,
          transform: `rotate(${items.note.rot}deg)`,
          zIndex: items.note.z
        }}
      >
        <p style={{ fontStyle: 'italic' }}>
          Open to Full Stack, Java &amp; MERN roles
        </p>
        <button
          type="button"
          onClick={onSwitchToForm}
          className="note__small note-btn"
          style={{ cursor: 'pointer', textDecoration: 'underline' }}
        >
          HYDERABAD · MESSAGE →
        </button>
      </div>
    </div>
  );
};

const Contact = () => {
  const [activeTab, setActiveTab] = useState('desk');
  const [bookOpen, setBookOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    const isLocal =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (!isLocal) {
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${resumeData.personalInfo.email}?subject=${subject}&body=${body}`;
      setStatus('Opening your email app to send the message.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3005/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      if (result.success) {
        setStatus('Message sent successfully.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Failed to send message.');
      }
    } catch {
      setStatus('Unable to reach local mail server.');
    }
  };

  return (
    <>
      <section id="contact" className="section contact">
        <div className="contact__copy">
          <span className="eyebrow">About &amp; Contact</span>
          <h2>
            Let&apos;s <em>talk</em>.
          </h2>
          <p>
            Everything about me is on this desk. Drag items around, click the book to flip
            through my résumé pages, or switch to the message form to write directly.
          </p>

          <ul className="contact__list">
            <li>
              <span>Email</span>
              <a href={`mailto:${resumeData.personalInfo.email}`}>
                {resumeData.personalInfo.email}
              </a>
            </li>
            <li>
              <span>Phone</span>
              <a href={`tel:${resumeData.personalInfo.phone}`}>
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
              >
                BAIRISAIKUMAR
              </a>
            </li>
          </ul>
        </div>

        <div className="contact__panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="panel-tabs" role="tablist" aria-label="Contact view">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'desk'}
                className={activeTab === 'desk' ? 'is-active' : ''}
                onClick={() => setActiveTab('desk')}
              >
                Interactive Desk
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'form'}
                className={activeTab === 'form' ? 'is-active' : ''}
                onClick={() => setActiveTab('form')}
              >
                Send a Message
              </button>
            </div>

            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setBookOpen(true)}
            >
              Open Résumé Book ↗
            </button>
          </div>

          {activeTab === 'desk' ? (
            <InteractiveDesk
              onOpenBook={() => setBookOpen(true)}
              onSwitchToForm={() => setActiveTab('form')}
            />
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-control"
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-control"
                  placeholder="you@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-control"
                  placeholder="Tell me about the role or project"
                />
              </div>

              <button type="submit" className="btn" style={{ width: '100%' }}>
                <Send size={15} strokeWidth={2} />
                {status === 'Sending...' ? 'Sending...' : 'Send message'}
              </button>

              {status && status !== 'Sending...' && (
                <p
                  style={{
                    margin: 0,
                    textAlign: 'center',
                    fontSize: '14px',
                    color:
                      status.includes('successfully') || status.includes('Opening')
                        ? 'var(--mint)'
                        : 'var(--warm)'
                  }}
                >
                  {status}
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      <ResumeBookModal open={bookOpen} onClose={() => setBookOpen(false)} />
    </>
  );
};

export default Contact;
