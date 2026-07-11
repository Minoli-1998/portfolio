import { useState } from 'react';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Marquee from './components/Marquee';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Process from './sections/Process';
import Why from './sections/Why';
import Contact from './sections/Contact';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <div className="grain" />
      <Cursor />
      <Loader onDone={() => setLoaded(true)} />
      {loaded && (
        <>
          <Nav />
          <main>
            <Hero />
            <div className="py-10 border-y border-line bg-ink-soft">
              <Marquee items={['WordPress', 'React', 'PHP', 'JavaScript', 'Responsive', 'Figma to Code', 'Performance']} />
            </div>
            <About />
            <Skills />
            <Services />
            <Experience />
            <Projects />
            <Process />
            <Why />
            <Contact />
          </main>
        </>
      )}
    </>
  );
}
