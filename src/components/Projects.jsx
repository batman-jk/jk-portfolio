import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach((card, i) => {
      gsap.fromTo(card,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          }
        }
      );
    });
  }, []);

  const projects = [
    { 
      title: 'ChitFundOS', 
      desc: 'An operating system/wrapper for managing chit funds efficiently using Dart.', 
      tags: ['Dart', 'App Development'],
      link: 'https://github.com/batman-jk/ChitFundOS'
    },
    { 
      title: 'Ahead', 
      desc: 'An innovative JavaScript web application designed for superior learning productivity.', 
      tags: ['JavaScript', 'Web Platform'],
      link: 'https://github.com/batman-jk/ahead'
    },
    { 
      title: 'Restaurant Price Competitor', 
      desc: 'A scraping/analytic tool to dynamically analyze restaurant prices to offer competitive insights.', 
      tags: ['JavaScript', 'Data', 'Scraping'],
      link: 'https://github.com/batman-jk/restaurant_price_competitor'
    },
  ];

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Selected Works.</h2>
        
        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <div key={idx} className="glass-panel project-card">
              <div className="project-card-header">
                <h3>{proj.title}</h3>
                <a href={proj.link} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`View ${proj.title} Project`} style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                  ↗
                </a>
              </div>
              <p className="project-desc">{proj.desc}</p>
              <div className="project-tags">
                {proj.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
