import Hero from "../features/landing/components/Hero";
import Geography from "../features/landing/components/Geography";
import AssetsShowcase from "../features/landing/components/AssetsShowcase";
import Journey from "../features/landing/components/Journey";
import BusinessArea from "../features/landing/components/BusinessArea";

export default function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      <Journey />
      <BusinessArea />
      <AssetsShowcase />
      <Geography />
    </div>
  );
}