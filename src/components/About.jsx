import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="container" ref={containerRef}>
        <h2 className="section-title">Who I Am.</h2>
        <div className="glass-panel about-panel">
          <p className="about-text">
            I'm Jaya Krishna, a passionate first-year BTech CSE student. I thrive on creating digital experiences that are not only functional but visually captivating. 
            Blending logic with creativity, I aim to redefine the standards of the modern web.
          </p>
          <div className="skills-container">
            {['React', 'Vite', 'HTML/CSS', 'JavaScript', 'C++', 'Java'].map((skill, idx) => (
              <span key={idx} className="skill-badge">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
