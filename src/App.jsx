import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="min-h-screen bg-brand-black text-brand-white selection:bg-neutral-700 selection:text-white">
      <CustomCursor />

      <main className="container mx-auto">
        <Hero />
        <Projects />
        <About />
      </main>

      <Contact />
    </div>
  );
}

export default App;
