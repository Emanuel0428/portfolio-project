import './styles/japones.css';
import Header from './components/jp/Header';
import Hero from './components/jp/Hero';
import Highlights from './components/jp/Highlights';
import Areas from './components/jp/Areas';
import Experience from './components/jp/Experience';
import Projects from './components/jp/Projects';
import Stack from './components/jp/Stack';
import Contact from './components/jp/Contact';
import Footer from './components/jp/Footer';

function App() {
  return (
    <div className="j2">
      <div className="wrap">
        <Header />
        <main>
          <Hero />
          <Highlights />
          <Areas />
          <Experience />
          <Projects />
          <Stack />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
