import { useRef, useEffect } from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 2);

const Hero = ({ istTime, onNavigate, lightsOn, onToggleLights }) => {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const screenRef = useRef(null);
  const copyRef = useRef(null);
  const hintRef = useRef(null);
  const tipRef = useRef(null);
  const codeRef = useRef(null);
  const skillsRef = useRef(null);
  const fadeRef = useRef(null);
  const geomRef = useRef({ cx: 900, cy: 360, vw: 1280, vh: 720, holdScale: 2.2 });

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      if (!stageRef.current || !screenRef.current) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const prevTransform = stageRef.current.style.transform;
      stageRef.current.style.transform = 'none';
      const sRect = stageRef.current.getBoundingClientRect();
      const mRect = screenRef.current.getBoundingClientRect();
      stageRef.current.style.transform = prevTransform;

      if (mRect.width === 0 || mRect.height === 0) return;

      const cx = mRect.left - sRect.left + mRect.width / 2;
      const cy = mRect.top - sRect.top + mRect.height / 2;
      const targetW = vw < 820 ? vw * 0.92 : Math.min(vw * 0.78, 860);
      const targetH = vh * 0.72;
      const holdScale = clamp(Math.min(targetW / mRect.width, targetH / mRect.height), 1.25, 2.75);

      geomRef.current = { cx, cy, vw: sRect.width || vw, vh: sRect.height || vh, holdScale };
    };

    const applyScroll = () => {
      rafId = 0;
      const heroEl = heroRef.current;
      if (!heroEl) return;

      const rect = heroEl.getBoundingClientRect();
      const scrollable = heroEl.offsetHeight - window.innerHeight;
      const p = scrollable > 0 ? clamp(-rect.top / scrollable, 0, 1) : 0;

      // 1. Fade and lift hero copy completely before monitor moves into left side
      const copyT = easeOut(clamp(p / 0.12, 0, 1));
      const copyAlpha = 1 - copyT;
      if (copyRef.current) {
        copyRef.current.style.opacity = copyAlpha.toFixed(3);
        copyRef.current.style.transform = `translate3d(0, ${(-64 * copyT).toFixed(1)}px, 0)`;
        copyRef.current.style.visibility = copyAlpha <= 0.01 ? 'hidden' : 'visible';
        copyRef.current.style.pointerEvents = p > 0.08 ? 'none' : 'auto';
      }

      // 2. Fade scroll hint & lamp tip out early
      const hintAlpha = 1 - clamp(p / 0.1, 0, 1);
      if (hintRef.current) {
        hintRef.current.style.opacity = hintAlpha.toFixed(3);
        hintRef.current.style.visibility = hintAlpha <= 0.01 ? 'hidden' : 'visible';
      }
      if (tipRef.current) {
        tipRef.current.style.opacity = hintAlpha.toFixed(3);
        tipRef.current.style.visibility = hintAlpha <= 0.01 ? 'hidden' : 'visible';
      }

      // 3. Center and zoom desk stage straight onto monitor screen
      const { cx, cy, vw, vh, holdScale } = geomRef.current;
      const centerT = easeInOut(clamp((p - 0.06) / 0.32, 0, 1));
      const zoomInT = easeInOut(clamp((p - 0.08) / 0.32, 0, 1));
      const holdDriftT = clamp((p - 0.4) / 0.34, 0, 1);
      const zoomThroughT = easeInOut(clamp((p - 0.74) / 0.26, 0, 1));

      const scale =
        1 +
        (holdScale - 1) * zoomInT +
        holdScale * 0.06 * holdDriftT +
        holdScale * 1.2 * zoomThroughT;

      const targetX = cx + (vw / 2 - cx) * centerT;
      const targetY = cy + (vh / 2 - cy) * centerT;
      const tx = targetX - scale * cx;
      const ty = targetY - scale * cy;

      if (stageRef.current) {
        stageRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }

      // 4. Crossfade monitor content from saikumar.tsx code to Technical Toolbox skills
      const codeAlpha = 1 - clamp((p - 0.14) / 0.12, 0, 1);
      const skillsAlpha = clamp((p - 0.2) / 0.12, 0, 1);
      if (codeRef.current) {
        codeRef.current.style.opacity = codeAlpha.toFixed(3);
      }
      if (skillsRef.current) {
        skillsRef.current.style.opacity = skillsAlpha.toFixed(3);
      }

      // 5. Fade smoothly into the page below when zooming through screen
      const fadeAlpha = clamp((p - 0.82) / 0.16, 0, 1);
      if (fadeRef.current) {
        fadeRef.current.style.opacity = fadeAlpha.toFixed(3);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(applyScroll);
      }
    };

    const handleResize = () => {
      measure();
      schedule();
    };

    measure();
    applyScroll();
    const initRaf = requestAnimationFrame(() => {
      measure();
      applyScroll();
    });

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(initRaf);
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToMonitorSkills = () => {
    if (!heroRef.current) return;
    const top = heroRef.current.offsetTop;
    const scrollable = heroRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + scrollable * 0.52, behavior: 'smooth' });
  };

  return (
    <section id="home" ref={heroRef} className="hero">
      <div className="hero__sticky">
        <div ref={stageRef} className="desk-stage">
          <div className="desk-room">
            {/* Wall Shelf with Books */}
            <div className="wall-shelf" aria-hidden="true">
              <div className="shelf-books">
                <span style={{ width: '16px', height: '58px', background: '#5b3928' }} />
                <span style={{ width: '18px', height: '64px', background: '#8a5a2b' }} />
                <span style={{ width: '15px', height: '52px', background: '#7c2f27' }} />
                <span style={{ width: '20px', height: '60px', background: '#2e3e5c' }} />
              </div>
            </div>

            {/* Ambient Window Hint */}
            <div className="wall-window" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>

            {/* Interactive Desk Lamp */}
            <button
              type="button"
              className="lamp-btn"
              onClick={onToggleLights}
              aria-label={lightsOn ? 'Turn off desk lamp' : 'Turn on desk lamp'}
              title={lightsOn ? 'Click to turn off lamp' : 'Click to turn on lamp'}
            >
              <div className="lamp-cone" aria-hidden="true" />
              <svg viewBox="0 0 150 220" width="150" height="220" aria-hidden="true">
                <ellipse cx="44" cy="202" rx="28" ry="8" fill="#1b202e" />
                <ellipse cx="44" cy="199" rx="24" ry="6" fill={lightsOn ? '#6e523a' : '#2f3647'} />
                <path
                  d="M44 198 L24 115 L72 44"
                  fill="none"
                  stroke="#363e52"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="24" cy="115" r="5" fill="#525c75" />
                <path d="M56 36 L92 26 L112 68 L62 68 Z" fill="#232938" />
                <ellipse
                  cx="87"
                  cy="68"
                  rx="13"
                  ry="6"
                  fill={lightsOn ? '#ffe4b5' : '#4a5368'}
                />
              </svg>
            </button>

            {/* Main Desktop Monitor ("The System") */}
            <div className="monitor-wrap">
              <div className="monitor-bezel">
                <span className="m-sticky m-sticky--1" aria-hidden="true" />
                <span className="m-sticky m-sticky--2" aria-hidden="true" />
                <span className="m-sticky m-sticky--3" aria-hidden="true" />

                <div
                  ref={screenRef}
                  className="monitor-screen"
                  onClick={scrollToMonitorSkills}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') scrollToMonitorSkills();
                  }}
                  aria-label="Zoom into monitor to view technical skills"
                >
                  {/* Layer 1: Code Editor (at rest) */}
                  <div ref={codeRef} className="screen-layer" style={{ opacity: 1 }}>
                    <div className="screen-topbar">
                      <span className="screen-dots" aria-hidden="true">
                        <i style={{ background: '#ff5f56' }} />
                        <i style={{ background: '#ffbd2e' }} />
                        <i style={{ background: '#27c93f' }} />
                      </span>
                      <span>saikumar.tsx</span>
                    </div>
                    <pre className="screen-code">
                      <span className="c-kw">const</span> engineer = {'{\n'}
                      {'  '}<span className="c-key">name</span>: <span className="c-str">&quot;Bairi Saikumar&quot;</span>,{'\n'}
                      {'  '}<span className="c-key">role</span>: <span className="c-str">&quot;Full Stack Developer&quot;</span>,{'\n'}
                      {'  '}<span className="c-key">stack</span>: [<span className="c-str">&quot;Java&quot;</span>, <span className="c-str">&quot;Spring Boot&quot;</span>, <span className="c-str">&quot;MERN&quot;</span>],{'\n'}
                      {'  '}<span className="c-key">erpModules</span>: <span className="c-str">&quot;Sales · Purchase · Bank&quot;</span>,{'\n'}
                      {'  '}<span className="c-key">status</span>: <span className="c-str">&quot;open to work&quot;</span>,{'\n'}
                      {'};\n\n'}
                      <span className="c-com">{'// scroll to inspect skills →'}</span>
                    </pre>
                  </div>

                  {/* Layer 2: Skills OS Matrix (revealed when zoomed into screen) */}
                  <div ref={skillsRef} className="screen-layer screen-skills" style={{ opacity: 0 }}>
                    <div className="screen-topbar">
                      <span className="screen-dots" aria-hidden="true">
                        <i style={{ background: '#ff5f56' }} />
                        <i style={{ background: '#ffbd2e' }} />
                        <i style={{ background: '#27c93f' }} />
                      </span>
                      <span>skills.matrix — workspace</span>
                      <span style={{ marginLeft: 'auto', color: 'var(--warm)' }}>
                        scroll ↓ to enter
                      </span>
                    </div>

                    <div className="screen-skills__head">
                      <strong>Technical Toolbox</strong>
                      <span>● {resumeData.skills.reduce((a, g) => a + g.items.length, 0)} capabilities</span>
                    </div>

                    <div className="screen-skills__grid">
                      {resumeData.skills.map((group, idx) => (
                        <div
                          key={group.group}
                          className={`screen-skill-box ${
                            idx === resumeData.skills.length - 1 ? 'screen-skill-box--wide' : ''
                          }`}
                        >
                          <h5>{group.group}</h5>
                          <div className="screen-skill-tags">
                            {group.items.map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="monitor-stand-neck" aria-hidden="true" />
              <div className="monitor-stand-base" aria-hidden="true" />
            </div>

            {/* Warm-Lit Desk Slab + Props */}
            <div className="desk-slab" aria-hidden="true">
              <div className="desk-mat" />

              <div className="desk-books">
                <span style={{ background: '#9c4c2b', width: '92%' }} />
                <span style={{ background: '#2b3957', width: '98%' }} />
                <span style={{ background: '#d49a4c', width: '88%' }} />
              </div>

              <div className="desk-keyboard">
                {[0, 1, 2, 3].map((row) => (
                  <div className="kb-row" key={row}>
                    {Array.from({ length: row === 3 ? 8 : 12 }).map((_, k) => (
                      <i key={k} />
                    ))}
                  </div>
                ))}
              </div>

              <div className="desk-mouse" />

              <div className="desk-plant">
                <div className="plant-leaves">
                  <span style={{ transform: 'translateX(-50%) rotate(-32deg)' }} />
                  <span style={{ transform: 'translateX(-50%) rotate(-12deg)', height: '38px' }} />
                  <span style={{ transform: 'translateX(-50%) rotate(10deg)', height: '40px' }} />
                  <span style={{ transform: 'translateX(-50%) rotate(30deg)' }} />
                </div>
                <div className="plant-pot" />
              </div>

              <div className="desk-mug" />
            </div>
          </div>
        </div>

        {/* Left Editorial Hero Copy */}
        <div className="hero__copy">
          <div ref={copyRef} className="hero__copy-inner">
            <p className="status">
              <span className="pulse" aria-hidden="true" />
              Open to work · {resumeData.personalInfo.city} · {istTime} IST
            </p>

            <h1>
              Hi, I&apos;m <em>{resumeData.personalInfo.firstName}</em>.
              <span>{resumeData.personalInfo.headlineSub}</span>
            </h1>

            <p className="hero__intro">
              MCA graduate with production internship experience across React, Node.js,
              Spring Boot, PostgreSQL, and SQL Server—pairing clean architecture with
              AI-assisted engineering workflows.
            </p>

            <div className="hero__cta">
              <button
                type="button"
                className="btn"
                onClick={() => onNavigate('experience')}
              >
                See my work
                <ArrowDownRight size={16} strokeWidth={2} />
              </button>

              <a
                href="/resume.docx"
                download="BAIRI_SAIKUMAR_RESUME.docx"
                className="btn btn--ghost"
              >
                <Download size={16} strokeWidth={1.75} />
                Download résumé
              </a>
            </div>

            <ul className="stackline" aria-label="Core stack">
              {resumeData.personalInfo.stackline.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <p ref={hintRef} className="scroll-hint" aria-hidden="true">
          Scroll to step into the screen
        </p>

        <p ref={tipRef} className="lamp-tip" aria-hidden="true">
          Click the lamp · click the monitor or scroll to inspect skills
        </p>

        <div ref={fadeRef} className="hero__fade" style={{ opacity: 0 }} aria-hidden="true" />
      </div>
    </section>
  );
};

export default Hero;
