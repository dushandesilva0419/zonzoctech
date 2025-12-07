import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solution from "./components/Solution";
import SuccessSection from "./components/SuccessSection";
import ProcessSection from "./components/ProcessSection";
import WhoWeAre from "./components/WhoWeAre";
import WhoWeAre2 from "./components/WhoWeAre2";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";



function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Solution />
      <SuccessSection />
      <ProcessSection />
      <WhoWeAre />
      <WhoWeAre2 />
      <ContactSection />
      <Footer />
       
      {/* rest of your site */}
    </>
  );
}

export default App;
