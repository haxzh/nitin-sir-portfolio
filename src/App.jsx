import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { About, Ventures, GlobalPresence, RealEstate, Education, Hospitality, Innovation, Foundation, Awards, Insights, Gallery } from "./components/Sections";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar />
    <main id="main-content">
      <Hero />
      <About />
      <Ventures />
      <GlobalPresence />
      <RealEstate />
      <Education />
      <Hospitality />
      <Innovation />
      <Foundation />
      <Awards />
      <Insights />
      <Gallery />
      <Contact />
    </main>
    <Footer />
  </>;
}
