import { useWindowDimensions } from "react-native";

const MOBILE = 768;
const TABLET = 1024;

export function useResponsive() {
  const { width } = useWindowDimensions();

  return {
    isMobile: width < MOBILE,
    isTablet: width >= MOBILE && width < TABLET,
    isDesktop: width >= TABLET,
    width,
  };
}
