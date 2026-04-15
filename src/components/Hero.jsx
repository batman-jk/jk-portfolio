import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const orbRef = useRef(null);
  const imageRef = useRef(null);
  const imageGlowRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      imageRef.current,
      { scale: 0.8, opacity: 0, y: 40 },
      { scale: 1, opacity: 1, y: 0, duration: 1.4, delay: 0.1 }
    )
    .fromTo(
      imageGlowRef.current,
      { scale: 0.6, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2 },
      "-=1.0"
    )
    .fromTo(
      [title1Ref.current, title2Ref.current],
      { y: 100, opacity: 0, rotateX: -20 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15 },
      "-=0.8"
    )
    .fromTo(
      subtitleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
      "-=0.6"
    );

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = Math.round((clientX / window.innerWidth) * 100) - 50;
      const y = Math.round((clientY / window.innerHeight) * 100) - 50;

      gsap.to(orbRef.current, {
        x: x * 2,
        y: y * 2,
        ease: 'power2.out',
        duration: 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="hero-section" ref={heroRef} id="home">
      <div className="hero-background">
        <div className="gradient-orb" ref={orbRef}></div>
        <div className="mesh-overlay"></div>
      </div>

      <div className="hero-content container">
        <div className="hero-layout">
          <div className="hero-text-wrapper">
            <h1 className="hero-title">
              <span className="hero-title-line" ref={title1Ref}>Jaya</span>
              <span className="hero-title-line accent-text" ref={title2Ref}>Krishna.</span>
            </h1>
            <p className="hero-subtitle" ref={subtitleRef}>
              Crafting digital excellence. <br /> BTech CSE 1st Year Student pushing the boundaries of web experiences.
            </p>
          </div>

          <div className="hero-image-wrapper" ref={imageRef}>
            <div className="hero-image-glow" ref={imageGlowRef}></div>
            <div className="hero-image-border">
              <img
                src="/images/jk-profile.jpg"
                alt="Jaya Krishna"
                className="hero-image"
              />
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span>Scroll to explore</span>
          <span className="bounce-arrow">↓</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
