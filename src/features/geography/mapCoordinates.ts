import { MAP_DIMENSIONS } from './components/RussiaMap';

/**
 * Converts pixel coordinates to percentage-based coordinates
 * relative to the SVG map dimensions
 */
export const convertToMapPercentage = (x: number, y: number) => {
  return {
    leftPercent: (x / MAP_DIMENSIONS.width) * 100,
    topPercent: (y / MAP_DIMENSIONS.height) * 100
  };
};

/**
 * Converts percentage coordinates back to pixel coordinates
 */
export const convertToPixelCoordinates = (leftPercent: number, topPercent: number) => {
  return {
    x: (leftPercent * MAP_DIMENSIONS.width) / 100,
    y: (topPercent * MAP_DIMENSIONS.height) / 100
  };
};