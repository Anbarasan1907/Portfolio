import React, { useState, useEffect } from 'react';
import Nav from './pages/Nav';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Education from './pages/Education';
import Projects from './pages/Projects';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import Footer from './pages/Footer';

export const ThemeContext = React.createContext();

function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <div className={`min-h-screen font-sans transition-colors duration-300 ${dark ? 'bg-gray-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
        <Nav />
        <main className="pt-24 pb-12 px-6 max-w-6xl mx-auto">
          <Home />
          <About />
          <Experience />
          <Education />
          <Projects />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
