import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import Projects from "../components/Projects/Projects";
import Gallery from "../components/Gallery/Gallery";
import Experience from "../components/Experience/Experience";
import Education from "../components/Education/Education";
import Resume from "../components/Resume/Resume";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Gallery />
        <Experience />
        <Education />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default Home;