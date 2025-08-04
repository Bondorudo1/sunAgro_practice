import HeroTemplate from "../components/templates/HeroTemplate";
import ActivitiesSection from "../features/activities/components/ActivitiesSection";
import activityBackgroundVideo from "../assets/activity.mp4";

export default function ActivityPage() {
  return (
    <div className="activity-page">
      <HeroTemplate videoSrc={activityBackgroundVideo} showStats={false}>
        <div className="hero__overlay-left">
          <h1 className="hero__title">
            From Field to Export: A Fully Integrated Grain Supply Chain
          </h1>
          <p className="hero__subtitle">
            SunAgro operates across the entire grain value chain — from sourcing
            raw products to delivering them globally. Each division is built to
            ensure reliability, scalability, and performance at every stage of
            the process.
          </p>
          <div className="hero__grid"></div>
        </div>

        <div className="hero__scroll-indicator">
          <span className="hero__scroll-text">Scroll for more ↓</span>
        </div>
      </HeroTemplate>
      
      <ActivitiesSection />
    </div>
  );
}