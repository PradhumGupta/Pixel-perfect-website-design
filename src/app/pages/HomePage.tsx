import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import CircleSection from "../components/CircleSection";
import Companies from "../components/Companies";
import TrialSection from "../components/TrialSection";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white">
      <Header />
      <Hero />
      <Features />
      <CircleSection />
      <Companies />
      <TrialSection />
      <Contact />
      <Footer />
    </div>
  );
}

export default HomePage;