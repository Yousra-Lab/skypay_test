import React, { useState } from 'react';

function Projects() {
  const [filter, setFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Plateforme de commerce en ligne complète avec panier, paiement et gestion des commandes.',
      image: null,
      tags: ['React', 'Node.js', 'MongoDB'],
      category: 'web',
      github: '#',
      demo: '#',
    },
    {
      id: 2,
      title: 'Task Manager App',
      description: 'Application de gestion de tâches avec authentification et synchronisation en temps réel.',
      image: null,
      tags: ['Vue.js', 'Firebase', 'Vuex'],
      category: 'web',
      github: '#',
      demo: '#',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Dashboard météo interactif avec prévisions sur 7 jours et géolocalisation.',
      image: null,
      tags: ['React', 'API REST', 'Chart.js'],
      category: 'web',
      github: '#',
      demo: '#',
    },
    {
      id: 4,
      title: 'Blog CMS',
      description: 'Système de gestion de contenu pour blogs avec éditeur WYSIWYG et SEO optimisé.',
      image: null,
      tags: ['PHP', 'Laravel', 'MySQL'],
      category: 'backend',
      github: '#',
      demo: '#',
    },
    {
      id: 5,
      title: 'Mobile Fitness App',
      description: 'Application mobile de suivi fitness avec programmes d\'entraînement personnalisés.',
      image: null,
      tags: ['React Native', 'Redux', 'Node.js'],
      category: 'mobile',
      github: '#',
      demo: '#',
    },
    {
      id: 6,
      title: 'Real-time Chat',
      description: 'Application de chat en temps réel avec support des groupes et partage de fichiers.',
      image: null,
      tags: ['Socket.io', 'Express', 'React'],
      category: 'web',
      github: '#',
      demo: '#',
    },
  ];

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === filter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Mes Projets</h2>

        <div className="project-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tous
          </button>
          <button
            className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
            onClick={() => setFilter('web')}
          >
            Web
          </button>
          <button
            className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
            onClick={() => setFilter('mobile')}
          >
            Mobile
          </button>
          <button
            className={`filter-btn ${filter === 'backend' ? 'active' : ''}`}
            onClick={() => setFilter('backend')}
          >
            Backend
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <div className="project-image-placeholder">
                  <span>{project.title.charAt(0)}</span>
                </div>
                <div className="project-overlay">
                  <a href={project.github} className="project-link" title="GitHub">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
                    </svg>
                  </a>
                  <a href={project.demo} className="project-link" title="Démo">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
