import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const ROOM_VIEWS = [
  {
    id: 'living',
    label: 'Living Spaces',
    title: 'Modern Living Room Showcase',
    summary: 'Custom wall paneling, false ceiling lighting layouts, and spatial seating previews.',
    bg: 'linear-gradient(135deg, rgba(242, 166, 90, 0.16), rgba(17, 26, 48, 0.9))',
    cards: [
      { name: 'Lighting', meta: 'Warm LED Cove' },
      { name: 'Storage', meta: 'Fluted TV Unit' },
      { name: 'Finish', meta: 'Matte Veneer' }
    ]
  },
  {
    id: 'kitchen',
    label: 'Modular Kitchen',
    title: 'Ergonomic Modular Kitchens',
    summary: 'L-shaped and island kitchen configurations with durable hardware specifications.',
    bg: 'linear-gradient(135deg, rgba(127, 224, 195, 0.14), rgba(17, 26, 48, 0.9))',
    cards: [
      { name: 'Layout', meta: 'L-Shape Counter' },
      { name: 'Cabinets', meta: 'Soft-Close Acrylic' },
      { name: 'Countertop', meta: 'Quartz Finish' }
    ]
  },
  {
    id: 'gallery',
    label: 'Project Gallery',
    title: 'Completed Hyderabad Homes',
    summary: 'Responsive photo gallery built with React components and deployed live on Netlify.',
    bg: 'linear-gradient(135deg, rgba(122, 168, 255, 0.16), rgba(17, 26, 48, 0.9))',
    cards: [
      { name: '3 BHK', meta: 'Kukatpally' },
      { name: 'Villa', meta: 'Jubilee Hills' },
      { name: 'Studio', meta: 'Madhapur' }
    ]
  }
];

const CONSOLE_MODES = [
  {
    id: 'browse',
    label: '[1] Browse',
    lines: [
      { tone: 't-muted', text: '$ java ShoppingApplication --mode customer' },
      { tone: 't-warm', text: '> SELECT id, name, price, stock FROM products;' },
      { tone: 't-mint', text: '101 | Mechanical Keyboard  | Rs. 2,499 | In Stock' },
      { tone: 't-mint', text: '102 | USB-C Dock Hub       | Rs. 1,799 | In Stock' }
    ]
  },
  {
    id: 'cart',
    label: '[2] Cart & Order',
    lines: [
      { tone: 't-muted', text: '> customer.addToCart(101, qty: 1);' },
      { tone: 't-warm', text: '> INSERT INTO cart_items (user_id, product_id) VALUES (7, 101);' },
      { tone: 't-mint', text: '[OK] Added to cart · Total: Rs. 2,499' },
      { tone: 't-mint', text: '[ORDER #1042] Saved via JDBC Transaction Commit' }
    ]
  },
  {
    id: 'admin',
    label: '[3] Admin Stock',
    lines: [
      { tone: 't-muted', text: '$ java ShoppingApplication --mode admin' },
      { tone: 't-warm', text: '> UPDATE products SET stock = stock + 15 WHERE id = 101;' },
      { tone: 't-mint', text: '[ADMIN] Inventory updated safely (PreparedStatement)' },
      { tone: 't-muted', text: '[INFO] Exception-safe connection closed.' }
    ]
  }
];

const BrowserPreview = () => {
  const [activeId, setActiveId] = useState('living');
  const view = ROOM_VIEWS.find((v) => v.id === activeId) || ROOM_VIEWS[0];

  return (
    <div className="mock-window">
      <div className="mock-window__bar">
        <span className="mock-dot" />
        <span>parnikainteriorshyd.netlify.app</span>
        <em>Interactive preview</em>
      </div>
      <div className="mock-window__content">
        <div className="mock-tabs" role="tablist" aria-label="Interiors preview tabs">
          {ROOM_VIEWS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeId === tab.id}
              className={`mock-tab ${activeId === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mock-stage" style={{ background: view.bg }}>
          <h4>{view.title}</h4>
          <p>{view.summary}</p>
          <div className="mock-card-row">
            {view.cards.map((c) => (
              <div className="mock-tile" key={c.name}>
                <b>{c.name}</b>
                <span>{c.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TerminalPreview = () => {
  const [modeId, setModeId] = useState('browse');
  const mode = CONSOLE_MODES.find((m) => m.id === modeId) || CONSOLE_MODES[0];

  return (
    <div className="mock-window">
      <div className="mock-window__bar">
        <span className="mock-dot" />
        <span>jdbc-shopping-cli</span>
        <em>Click commands</em>
      </div>
      <div className="mock-terminal">
        <div className="mock-tabs" role="tablist" aria-label="Shopping CLI commands">
          {CONSOLE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={modeId === m.id}
              className={`mock-tab ${modeId === m.id ? 'is-active' : ''}`}
              onClick={() => setModeId(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="mock-terminal__log">
          {mode.lines.map((line, i) => (
            <div key={i} className={line.tone}>
              {line.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="section__head">
        <span className="eyebrow">Featured Projects</span>
        <h2>Things I&apos;ve built from scratch.</h2>
        <p>
          Try the interactive previews inside each card, or open the live site and source code.
        </p>
      </div>

      <div className="projects">
        {resumeData.projects.map((project, index) => (
          <motion.article
            key={project.id}
            className={`project ${index === 0 ? 'project--feature' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <div className="project__visual">
              {project.visualType === 'browser' ? <BrowserPreview /> : <TerminalPreview />}
            </div>

            <div className="project__body">
              <span className="eyebrow">{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="chips">
                {project.technologies.map((tech) => (
                  <span key={tech} className="chip">{tech}</span>
                ))}
              </div>

              <div className="project__links">
                {project.live && (
                  <a
                    className="btn btn--sm"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </a>
                )}
                {project.github && (
                  <a
                    className="btn btn--ghost btn--sm"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source on GitHub
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}

        <motion.article
          className="project project--more"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <div className="project__body more-grid">
            <div>
              <span className="eyebrow">More Code &amp; Training</span>
              <h3 style={{ marginTop: '10px' }}>See all repositories on GitHub.</h3>
              <p style={{ marginTop: '10px' }}>
                From Java JDBC systems and Spring Boot services to full-stack React &amp; Node.js apps.
              </p>
              <div className="project__links" style={{ marginTop: '16px' }}>
                <a
                  className="btn btn--sm"
                  href={resumeData.personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit GitHub profile
                  <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              </div>
            </div>

            <ul className="repo-list">
              {resumeData.certifications.map((cert) => (
                <li key={cert.id}>
                  <b>{cert.title} · {cert.provider}</b>
                  <span>{cert.description}</span>
                </li>
              ))}
              <li>
                <b>MERN &amp; Java Full Stack Practice</b>
                <span>REST APIs, Prisma ORM, PostgreSQL, SQL Server, and Tailwind UI</span>
              </li>
            </ul>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default Projects;
