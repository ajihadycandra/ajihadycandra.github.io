
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import BackToTop from "./components/BackToTop";

import ProjectDetail from "./pages/ProjectDetail";

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route
              path="/projects/:slug"
              element={<ProjectDetail />}
            />
          </Routes>
        </main>
        <ScrollReveal />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
}

export default App;
