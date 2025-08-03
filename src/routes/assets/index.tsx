import HeroTemplate from "../../components/templates/HeroTemplate";
import LogisticsSection from "../../components/assets/LogisticsSection";
import heroBackgroundVideo from "../../assets/assets_page.mp4";

export default function AssetsPage() {
 return (
   <div className="assets-page">
     <HeroTemplate videoSrc={heroBackgroundVideo} showStats={false}>
       <div className="hero__overlay-left">
         <h1 className="hero__title">Our Assets</h1>
         <p className="hero__subtitle">
           The Infrastructure Behind Our Scale From terminals to transport to
           retail, SunAgro's strength lies in its real, operational assets —
           built and owned, not rented. Each plays a key role in our ability to
           deliver quality and volume consistently.
         </p>
         <div className="hero__grid">
           
         </div>
       </div>
       
       <div className="hero__scroll-indicator">
         <span className="hero__scroll-text">Scroll for more ↓</span>
       </div>
     </HeroTemplate>
     
     {/* Logistics Section */}
     <LogisticsSection />
   </div>
 );
}