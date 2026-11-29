import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Views from "./components/Views";
import HowItWorks from "./components/HowItWorks";
import Free from "./components/Free";
import Footer from "./components/Footer";

export default function LandingPage() {
  return (
    <div
      className="vf-landing min-h-screen bg-vf-bg font-vf-sans text-base leading-[1.55] text-vf-text antialiased"
    >
      <Header />
      <main>
        <Hero />
        <Features />
        <Views />
        <HowItWorks />
        <Free />
      </main>
      <Footer />
    </div>
  );
}
