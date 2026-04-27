import { useMemo } from "react";
import { useWindowDimensions } from "react-native";

const MAX_CONTENT_WIDTH = 1120;
const TABLET_BREAKPOINT = 768;
const DESKTOP_BREAKPOINT = 1024;

export function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const safeWidth = Math.max(320, width);
    const isTablet = safeWidth >= TABLET_BREAKPOINT;
    const isDesktop = safeWidth >= DESKTOP_BREAKPOINT;
    const horizontalPadding = isDesktop ? 32 : isTablet ? 24 : 16;
    const contentWidth = Math.min(
      MAX_CONTENT_WIDTH,
      safeWidth - horizontalPadding * 2,
    );
    const columns = isDesktop ? 4 : isTablet ? 3 : 2;

    return {
      screenWidth: safeWidth,
      screenHeight: height,
      isTablet,
      isDesktop,
      horizontalPadding,
      contentWidth,
      columns,
    };
  }, [height, width]);
}
