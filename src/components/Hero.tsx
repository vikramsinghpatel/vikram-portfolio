import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/hero.scss';

export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__eyebrow">
              Senior UI/UX Designer & Frontend Engineer · Design Systems & Accessibility
            </p>
            <h1 className="hero__title">
              From User Story to Figma to Production-Ready UI.
            </h1>
            <p className="hero__sub">
              Hi, I’m Vikram—a Senior UI/UX Designer & Frontend Engineer with{' '}
              <strong>6.5+ years of experience</strong> turning product requirements into{' '}
              <strong>Figma wireframes, interactive prototypes & design mockups</strong>, then
              building semantic, WCAG-accessible UI layers with{' '}
              <strong>HTML5, CSS3/SCSS, and JavaScript (ES6+)</strong> across{' '}
              <strong>Salesforce LWC, Angular, and React</strong>.
            </p>

            <div className="hero__actions">
              <a href="#work" className="hero__btn hero__btn--primary">
                View Selected Work
              </a>
              <a href="/Vikram_Singh_Resume.pdf" download className="hero__btn hero__btn--secondary">
                Download Resume
              </a>
            </div>
          </div>

          <div className="hero__media">
            <img
              src={profilePic}
              alt="Vikram Singh, Senior UI/UX Designer and Frontend Engineer"
              className="hero__avatar"
            />
          </div>
        </div>

        <div className="hero__metrics">
          <div>
            <strong>6.5+ Years</strong>
            <span>Figma Prototypes, HTML/SCSS & JS</span>
          </div>
          <div>
            <strong>100,000+ Users</strong>
            <span>Enterprise LWC, Angular & React UI</span>
          </div>
          <div>
            <strong>30+ Components</strong>
            <span>WCAG 2.1 / 2.2 Compliant</span>
          </div>
        </div>
      </div>
    </section>
  );
}