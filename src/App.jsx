import './App.css'
import About from './components/layout/about/About';
import Contact from './components/layout/contact/Contact';
import Experience from './components/layout/experience/Experience';
import Footer from './components/layout/footer/Footer';
import Navbar from './components/layout/header/Navbar';
import Hero from './components/layout/home/Hero';
import Projects from './components/layout/projects/Projects';
import Skills from './components/layout/skills/Skills';



function App() {

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App
