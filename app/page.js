import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import Dakwah from "./components/Dakwah";
import Gallery from "./components/Gallery";
import Social from "./components/Social";
import Education from "./components/Education";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <VisionMission />
      <Dakwah />
      <Education />
      <Gallery />
      <Social />
      <Footer />
    </>
  );
}
