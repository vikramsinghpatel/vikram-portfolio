import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/hero.scss';

const HIGHLIGHTS = [
  { value: '6.5+', label: 'Years of experience' },
  { value: '1M+', label: 'Users across portals' },
  { value: '30+', label: 'Reusable LWC components' },
];

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero__layout">
        <div className="hero__content">
          <p className="hero__eyebrow">Senior UI/UX Designer <span>&</span> Frontend Engineer</p>
          <h1 id="hero-title">Designing experiences.<br /><span>Building interfaces.</span></h1>
          <p className="hero__description">I turn complex requirements into clear user journeys, thoughtful Figma designs and responsive frontend experiences.</p>
          <div className="hero__actions">
            <a href="#work" className="button button--primary">Explore my work <span aria-hidden="true">↗</span></a>
            <a href="/Vikram_Singh_Resume.pdf" download className="button button--secondary">Download resume <span aria-hidden="true">↓</span></a>
          </div>
          <p className="hero__location">Jaipur, India <span>·</span> Open to opportunities</p>
        </div>
        <div className="hero__portrait">
          <img src={profilePic} alt="Vikram Singh" />
        </div>
      </div>
      <div className="container hero__highlights">
        {HIGHLIGHTS.map(item => <div className="hero__highlight" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
      </div>
    </section>
  );
}
