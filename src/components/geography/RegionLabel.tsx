import React from 'react';
import { RegionData } from '../../types/geography';

interface RegionLabelProps {
  region: RegionData;
  isActive: boolean;
  onClick: () => void;
}

const RegionLabel: React.FC<RegionLabelProps> = ({ region, isActive, onClick }) => {
  return (
    <div 
      className={`region-label ${isActive ? 'region-label--active' : ''}`}
      style={{
        position: 'absolute',
        left: `${region.position.x}px`,
        top: `${region.position.y - 40}px`,
      }}
    >
      {/* Vertical line */}
      <div className="region-label__line"></div>
      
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