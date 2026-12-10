import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/hero.scss';

export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__eyebrow">UI/UX Developer · Design Systems &amp; Accessibility</p>
            <h1 className="hero__title">From User Story to Figma to Production UI Code.</h1>
            <p className="hero__sub">
              I’m Vikram, a Senior UI/UX Developer with <strong>6.5+ years of experience</strong>{' '}
              translating raw requirements into wireframes, Figma design systems, and clean,
              WCAG-compliant frontend code—including <strong>4.5 years delivering 3–4 US state
              government platforms</strong>.
            </p>

            <div className="hero__actions">
              <a href="#work" className="hero__btn hero__btn--primary">
                Explore Selected Work
              </a>
              <a href="/Vikram_Singh_Resume.pdf" download className="hero__btn hero__btn--secondary">
                Download Resume
              </a>
            </div>
          </div>

          <div className="hero__media">
            <img
              src={profilePic}
              alt="Vikram Singh, Senior UI/UX Developer"
              className="hero__avatar"
            />
          </div>
        </div>

        <div className="hero__metrics">
          <div>
            <strong>6.5+ Years</strong>
            <span>UI/UX &amp; Presentation Layer</span>
          </div>
          <div>
            <strong>3–4 Portals</strong>
            <span>US Public Sector Systems</span>
          </div>
          <div>
            <strong>WCAG 2.1 AA</strong>
            <span>Accessibility &amp; Token Architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
}