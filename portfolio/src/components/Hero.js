import React from 'react';

function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">Bonjour, je suis</p>
          <h1 className="hero-name">Jean Dupont</h1>
          <h2 className="hero-title">Développeur Full Stack</h2>
          <p className="hero-description">
            Passionné par le développement web et la création d'expériences
            utilisateur exceptionnelles. Je transforme vos idées en réalité digitale.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToContact}>
              Me contacter
            </button>
            <a href="#projects" className="btn btn-secondary">
              Voir mes projets
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-placeholder">
            <span>JD</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
}

export default Hero;
