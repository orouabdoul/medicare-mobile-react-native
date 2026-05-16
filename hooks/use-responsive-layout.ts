import { useMemo } from "react";
import { useWindowDimensions } from "react-native";
import {
    borderRadius,
    BREAKPOINTS,
    componentHeights,
    getColumnWidth,
    getDeviceType,
    getGridColumns,
    getHorizontalPadding,
    getSafeContentWidth,
    getVerticalPadding,
    iconSizes,
    isLandscape,
    spacing,
    typography,
} from "../utils/responsive";

export function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const safeWidth = Math.max(320, width);
    const deviceType = getDeviceType();
    const isSmall = deviceType === 'small';
    const isMedium = deviceType === 'medium';
    const isLarge = deviceType === 'large';
    const isTablet = deviceType === 'tablet';
    const isDesktop = deviceType === 'desktop';
    const landscape = isLandscape();
    
    const horizontalPadding = getHorizontalPadding();
    const verticalPadding = getVerticalPadding();
    const contentWidth = getSafeContentWidth();
    const columns = getGridColumns();

    return {
      // Dimensions
      screenWidth: safeWidth,
      screenHeight: height,
      contentWidth,
      
      // Device types
      deviceType,
      isSmall,
      isMedium,
      isLarge,
      isTablet,
      isDesktop,
      isMobile: !isTablet && !isDesktop,
      landscape,
      
      // Spacing
      horizontalPadding,
      verticalPadding,
      spacing,
      
      // Typography
      typography,
      
      // Icons
      iconSizes,
      
      // Border radius
      borderRadius,
      
      // Component heights
      componentHeights,
      
      // Grid
      columns,
      getColumnWidth: (cols?: number, gap?: number) => 
        getColumnWidth(cols || columns, gap),
      
      // Breakpoints
      breakpoints: BREAKPOINTS,
      columns,
    };
  }, [height, width]);
}
