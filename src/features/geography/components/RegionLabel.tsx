import React from 'react';
import { RegionData } from '../geography';
import { convertToMapPercentage } from '../mapCoordinates';

interface RegionLabelProps {
  region: RegionData;
  isActive: boolean;
  onClick: () => void;
}

const RegionLabel: React.FC<RegionLabelProps> = ({ region, isActive, onClick }) => {
  const { leftPercent, topPercent } = convertToMapPercentage(
    region.position.x, 
    region.position.y
  );
  
  // Use custom tab position if provided, otherwise use calculated position
  const tabLeft = region.tabPosition?.left || `${leftPercent}%`;
  const tabTop = region.tabPosition?.top || `${topPercent}%`;
  
  return (
    <div 
      className={`region-label region-label--${region.id} ${isActive ? 'region-label--active' : ''}`}
      style={{
        position: 'absolute',
        left: tabLeft,
        top: tabTop,
      }}
    >
      {/* 90-degree angle line */}
      <div className="region-label__line"></div>
      
      {/* Connection dot */}
      <div className="region-label__connection-dot"></div>
      
      {/* Label tab */}
      <button 
        className="region-label__tab"
        onClick={onClick}
      >
        {region.nameEn}
      </button>
    </div>
  );
};

export default RegionLabel;