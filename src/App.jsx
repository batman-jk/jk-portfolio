import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import './App.css'; // Just in case, though mostly using index.css and component css

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
      </main>
      <footer style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem', backgroundColor: 'var(--bg-primary)' }}>
        <p>&copy; {new Date().getFullYear()} Jaya Krishna. Developed with passion.</p>
      </footer>
    </>
  );
}

export default App;
