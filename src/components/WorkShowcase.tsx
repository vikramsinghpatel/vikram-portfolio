import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type CaseStudy } from '../data/portfolioData';
import '../styles/components/WorkShowcase.scss';

interface WorkShowcaseProps {
  onSelect: (project: CaseStudy) => void;
}

interface OrbitItem {
  projectIndex: number;
  label: string;
  sublabel: string;
  variant: 'dark' | 'light';
}

const ORBIT_CARDS: OrbitItem[] = [
  { projectIndex: 0, label: 'NYC MyCity', sublabel: 'Child Care Intake', variant: 'dark' },
  { projectIndex: 1, label: 'MO PRO', sublabel: 'Licensing Portal', variant: 'light' },
  { projectIndex: 2, label: 'MA DESE', sublabel: 'Special Ed A11y', variant: 'light' },
  { projectIndex: 3, label: 'VT TVRS', sublabel: 'Vital Records UI', variant: 'dark' },
  { projectIndex: 4, label: 'NYC DCAS', sublabel: 'Municipal Services', variant: 'light' },
  { projectIndex: 5, label: 'Lernlupe', sublabel: 'React EdTech SaaS', variant: 'light' },
  { projectIndex: 6, label: 'SA Health', sublabel: 'COVID Case Tracking', variant: 'dark' },
  { projectIndex: 7, label: 'INBiz BSD', sublabel: 'Angular Modernization', variant: 'light' },
];

export function WorkShowcase({ onSelect }: WorkShowcaseProps) {
  const stageRef = useRef<HTMLElement>(null);
  const [stageProgress, setStageProgress] = useState(0);
  const [baseRadius, setBaseRadius] = useState(295);

  useEffect(() => {
    let ticking = false;

    const handleResize = () => {
      // Wide ring with compact cards leaves generous open center for "Selected works"
      const safeRadius = Math.min(315, Math.max(245, window.innerHeight * 0.32));
      setBaseRadius(safeRadius);
    };

    const handleScroll = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = -rect.top / scrollable;
      setStageProgress(Math.min(Math.max(raw, 0), 1));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    handleResize();
    handleScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const totalProjects = PROJECTS.length;
  const stepAngle = 360 / ORBIT_CARDS.length;

  const introOpacity = Math.max(0, 1 - stageProgress / 0.07);
  const focusBlend = Math.min(Math.max((stageProgress - 0.07) / 0.09, 0), 1);
  const carouselProgress = Math.min(Math.max((stageProgress - 0.16) / 0.84, 0), 1);

  const continuousIndex = carouselProgress * (totalProjects - 1);
  const activeIndex = Math.round(continuousIndex);
  const activeProject = PROJECTS[activeIndex];

  const orbitRotation = 180 - continuousIndex * stepAngle;
  const formatNum = (n: number) => String(n).padStart(2, '0');

  const jumpToProject = (targetIdx: number) => {
    if (!stageRef.current) return;
    const clamped = Math.min(Math.max(targetIdx, 0), totalProjects - 1);
    const stageTop = window.scrollY + stageRef.current.getBoundingClientRect().top;
    const scrollable = stageRef.current.offsetHeight - window.innerHeight;
    const targetProgress = 0.16 + (clamped / (totalProjects - 1)) * 0.84;
    window.scrollTo({
      top: stageTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  return (
    <section id="work" ref={stageRef} className="work-stage">
      <div className="work-stage__sticky">
        {/* Centered Header */}
        <div
          className="work-stage__intro"
          style={{
            opacity: introOpacity,
            visibility: introOpacity <= 0.01 ? 'hidden' : 'visible',
            transform: `translate(-50%, calc(-50% - ${(1 - introOpacity) * 24}px))`,
            pointerEvents: introOpacity < 0.5 ? 'none' : 'auto',
          }}
        >
          <p className="eyebrow-label">2020 — TODAY · {totalProjects} CASE STUDIES</p>
          <h2 className="section-title">Selected works</h2>
          <p className="work-stage__sub">
            A few complex systems I’ve had the joy of making clearer
          </p>
        </div>

        {/* Left Spotlight Info Panel */}
        <div
          className="work-stage__spotlight"
          style={{
            opacity: focusBlend,
            visibility: focusBlend <= 0.01 ? 'hidden' : 'visible',
            transform: `translateY(calc(-50% + ${(1 - focusBlend) * 18}px))`,
            pointerEvents: focusBlend < 0.6 ? 'none' : 'auto',
          }}
        >
          <div className="work-stage__nav-row">
            <div
              className="work-stage__counter"
              aria-label={`Project ${activeIndex + 1} of ${totalProjects}`}
            >
              <span className="is-current">{formatNum(activeIndex + 1)}</span>
              <span className="work-stage__ticks" aria-hidden="true">
                {Array.from({ length: totalProjects }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    tabIndex={-1}
                    onClick={() => jumpToProject(i)}
                    className={i === activeIndex ? 'is-lit' : ''}
                  />
                ))}
              </span>
              <span>{formatNum(totalProjects)}</span>
            </div>

            <div className="work-stage__arrows">
              <button
                type="button"
                aria-label="Previous project"
                disabled={activeIndex === 0}
                onClick={() => jumpToProject(activeIndex - 1)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next project"
                disabled={activeIndex === totalProjects - 1}
                onClick={() => jumpToProject(activeIndex + 1)}
              >
                →
              </button>
            </div>
          </div>

          <h3 className="work-stage__project-title">{activeProject.title}</h3>
          <p className="work-stage__project-tag">{activeProject.tag}</p>

          <button
            type="button"
            className="work-stage__cta"
            onClick={() => onSelect(activeProject)}
          >
            <span className="work-stage__cta-circle" aria-hidden="true">↗</span>
            <span>VIEW CASE STUDY</span>
          </button>
        </div>
        {/* Orbiting 3D Monochrome UI Cards */}
        <div
          className="work-stage__orbit"
          style={{
            transform: `translate(calc(-50% + ${focusBlend * 22}vw), -50%)`,
          }}
        >
          {ORBIT_CARDS.map((card, idx) => {
            const angleDeg = idx * stepAngle + orbitRotation;
            const angleRad = (angleDeg * Math.PI) / 180;
            const x = Math.cos(angleRad) * baseRadius;
            const y = Math.sin(angleRad) * baseRadius;

            const diff = Math.abs((((angleDeg - 180) % 360) + 540) % 360 - 180);
            const rawProximity = Math.max(0, 1 - diff / 95);
            // Sharp falloff so ONLY the active 9 o'clock card enlarges while neighbors stay compact
            const focusCurve = Math.pow(rawProximity, 2.2);
            const isFeatured = focusBlend > 0.5 && diff < 18;

            const ringTilt = Math.sin(angleRad) * -18;
            const spotlightTiltZ = (1 - focusCurve) * (Math.sin(angleRad) * 8);
            const cardTiltZ = focusBlend > 0.2 ? spotlightTiltZ : ringTilt;

            const verticalFactor = Math.sin(angleRad);
            const rotateX = focusBlend * (-verticalFactor * 24);
            const rotateY = focusBlend * ((1 - focusCurve) * -20);
            const translateZ = focusBlend * ((focusCurve - 0.4) * 120);

            // Compact 0.58 scale in circle -> 0.58 neighbors & 1.38 featured card in spotlight
            const circleScale = 0.58;
            const spotlightScale = 0.58 + focusCurve * 0.8;
            const cardScale = circleScale + focusBlend * (spotlightScale - circleScale);
            const cardOpacity = focusBlend > 0.2 ? 0.32 + rawProximity * 0.68 : 1;

            return (
              <button
                key={card.label}
                type="button"
                onClick={() =>
                  isFeatured
                    ? onSelect(PROJECTS[card.projectIndex])
                    : jumpToProject(card.projectIndex)
                }
                className={`orbit-card orbit-card--${card.variant} ${isFeatured ? 'is-featured' : ''}`}
                style={{
                  opacity: cardOpacity,
                  transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${cardTiltZ}deg) scale(${cardScale})`,
                  zIndex: Math.round(focusCurve * 30) + 1,
                }}
              >
                <div className="orbit-card__chrome">
                  <span />
                  <span />
                  <span />
                  <small>{card.sublabel}</small>
                </div>

                <div className="orbit-card__ui">
                  <div className="ui-mock__nav">
                    <span className="ui-mock__pill is-active" />
                    <span className="ui-mock__pill" />
                    <span className="ui-mock__pill" />
                  </div>
                  <div className="ui-mock__body">
                    <div className="ui-mock__hero-box">
                      <i />
                      <i />
                    </div>
                    <div className="ui-mock__grid">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>

                <div className="orbit-card__label">
                  <strong>{card.label}</strong>
                  <span>{card.sublabel}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Stack */}
        <div className="container work-stage__mobile-grid">
          <p className="eyebrow-label">2020 — TODAY · {totalProjects} CASE STUDIES</p>
          <h2 className="section-title">Selected works</h2>
          <div className="work-stage__mobile-list">
            {PROJECTS.map((project, idx) => (
              <article key={project.id} className="mobile-work-card">
                <span className="eyebrow-label">
                  {formatNum(idx + 1)} · {project.tag}
                </span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <button
                  type="button"
                  className="pill-cta"
                  onClick={() => onSelect(project)}
                >
                  <span>View Case Study</span>
                  <span className="pill-cta__icon" aria-hidden="true">↗</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
