import React from 'react';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">À propos de moi</h2>
        <div className="about-content">
          <div className="about-image">
            <div className="about-image-frame">
              <div className="about-image-placeholder">
                <span>Photo</span>
              </div>
            </div>
          </div>
          <div className="about-text">
            <p>
              Je suis un développeur web passionné avec plus de 5 ans d'expérience
              dans la création d'applications web modernes et performantes.
            </p>
            <p>
              Mon expertise couvre le développement front-end avec React, Vue.js,
              et le développement back-end avec Node.js, Python et PHP. Je suis
              constamment à la recherche de nouvelles technologies et méthodes
              pour améliorer mes compétences.
            </p>
            <p>
              Quand je ne code pas, vous me trouverez en train d'explorer de
              nouvelles technologies, de contribuer à des projets open source,
              ou de partager mes connaissances avec la communauté.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Années d'expérience</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projets réalisés</span>
              </div>
              <div className="stat">
                <span className="stat-number">30+</span>
                <span className="stat-label">Clients satisfaits</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
