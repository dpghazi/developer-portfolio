import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <div className="page-content">
          <About />
          <Experience />
          <Projects />
        </div>
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
