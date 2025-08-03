import AssetsShowcaseSection from "../../components/landing/AssetsShowcase";
import BusinessAreasSection from "../../components/landing/BusinessArea";
import Geography from "../../components/landing/Geography";
import Hero from "../../components/landing/Hero";
import Journey from "../../components/landing/Journey";



export default function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      <Journey />
      <BusinessAreasSection />
      <AssetsShowcaseSection />
      <Geography/>

      {/* Image masked into a custom shape using SVG */}

    </div>
  );
}
