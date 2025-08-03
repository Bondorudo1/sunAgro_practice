import { useState } from "react";
import RussiaMap from "./RussiaMap";
import RegionLabel from "./RegionLabel";
import RegionInfoPanel from "./RegionInfoPanel";
import { regionsData } from "../../data/regions";
import { RegionData } from "../../types/geography";

const GeographyCard = () => {
  const [activeTab, setActiveTab] = useState("regions");
  const [selectedRegion, setSelectedRegion] = useState<RegionData | null>(null);
  const [isInfoPanelVisible, setIsInfoPanelVisible] = useState(false);

  const handleRegionClick = (region: RegionData) => {
    if (selectedRegion?.id === region.id && isInfoPanelVisible) {
      // Close if clicking same region
      setIsInfoPanelVisible(false);
      setSelectedRegion(null);
    } else {
      // Open new region
      setSelectedRegion(region);
      setIsInfoPanelVisible(true);
    }
  };

  const handleClosePanel = () => {
    setIsInfoPanelVisible(false);
    setSelectedRegion(null);
  };

  return (
    <div className="geography-card">
      <div className="geography-card__header">
        <h1 className="geography-card__title">Geography</h1>
        <div className="geography-card__tabs">
          <button
            className={`geography-card__tab ${
              activeTab === "regions" ? "geography-card__tab--active" : ""
            }`}
            onClick={() => setActiveTab("regions")}
          >
            Regions
          </button>
          <button
            className={`geography-card__tab ${
              activeTab === "terminals" ? "geography-card__tab--active" : ""
            }`}
            onClick={() => setActiveTab("terminals")}
          >
            Terminals
          </button>
        </div>
      </div>

      <div className="geography-card__content">
        <div className="geography-card__map-container">
          <div className="geography-card__map-wrapper">
            <RussiaMap />
            
            {/* Region Labels */}
            {regionsData.map((region) => (
              <RegionLabel
                key={region.id}
                region={region}
                isActive={selectedRegion?.id === region.id}
                onClick={() => handleRegionClick(region)}
              />
            ))}
          </div>
          
          {/* Info Panel */}
          {selectedRegion && (
            <RegionInfoPanel
              region={selectedRegion}
              isVisible={isInfoPanelVisible}
              onClose={handleClosePanel}
            />
          )}
        </div>
      </div>

    </div>
  );
};

export default GeographyCard;
