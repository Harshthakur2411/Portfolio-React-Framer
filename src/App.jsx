import "./app.scss";
import Test from "./Test";
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Parallax from "./components/parallax/Parallax";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import Cursor from "./components/cursor/Cursor";
const App = () => {
const projectsRef = useRef(null);
const contactRef = useRef(null);  
  return (
    <div>
      <Cursor />
      <section id="Home">
        <Navbar />
        <Hero />
      </section>

      <section id="Skills">
        <Parallax type="Skills" />
      </section>
      <section id="Skills">
        <Skills />
      </section>
      <section ref={projectsRef} id="Projects">
        <Parallax type="Projects" />
      </section>
      <Projects />
      <section id="Contact" ref={contactRef}>
        <Contact />
      </section>
    </div>
  );
};

export default App;
