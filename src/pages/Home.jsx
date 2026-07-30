import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Features from "../components/Features/Features";
import HowItWorks from "../components/HowItWorks/HowItWorks";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#07111f] via-[#0b1730] to-[#07111f] text-white">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
    </div>
  );
}

export default Home;