import profilePic from '../assets/vikram-profile_pic.jpeg';
import '../styles/components/hero.scss';
const HIGHLIGHTS = [{ value: '6.5+', label: 'Years of experience' }, { value: '1M+', label: 'Users across portals' }, { value: '30+', label: 'Reusable LWC components' }];
export function Hero() {
 return <section className="hero" id="home" aria-labelledby="hero-title">
  <div className="container hero__layout">
   <div className="hero__content">
    <p className="eyebrow-label">DESIGN · EXPERIENCE · ENGINEERING</p>
    <h1 id="hero-title">Designing experiences.<br /><span>Building interfaces.</span></h1>
    <p className="hero__description">I turn complex requirements into clear user journeys, thoughtful Figma designs and responsive frontend experiences.</p>
    <div className="hero__actions"><a href="#work" className="button button--primary">Explore my work <span aria-hidden="true">↗</span></a><a href="#contact" className="button button--secondary">Get in touch <span aria-hidden="true">↗</span></a></div>
   </div>
   <div className="hero__profile">
    <div className="hero__portrait"><img src={profilePic} alt="Portrait of Vikram Singh" /></div>
    <h2>Vikram Singh</h2>
    <p className="hero__role">Senior UI/UX Designer &amp; Frontend Engineer</p>
    <p className="hero__bio">Designing useful digital experiences and building them into responsive interfaces.</p>
    <p className="hero__location"><span aria-hidden="true">⌖</span> Jaipur, India <span className="hero__availability">· Open to opportunities</span></p>
   </div>
  </div>
  <div className="container hero__highlights">{HIGHLIGHTS.map(item => <div className="hero__highlight" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
 </section>;
}