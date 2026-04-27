import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const COLORS = {
  PRIMARY: "#1A6B8A",
  WHITE: "#FFFFFF",
  MUTED: "#B0C4D4",
};

const SplashScreen = () => {
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const loaderOpacity = useSharedValue(0.3);

  useEffect(() => {
    console.log("Splash mounted"); // 🔍 DEBUG

    // animation logo
    opacity.value = withTiming(1, { duration: 1000 });
    scale.value = withTiming(1, { duration: 1000 });

    loaderOpacity.value = withRepeat(
      withTiming(1, { duration: 600 }),
      -1,
      true,
    );

    const timer = setTimeout(() => {
      console.log("Redirecting..."); // 🔍 DEBUG
      navigation.replace("Onboarding");
    }, 3000);

    return () => clearTimeout(timer);
  }, [loaderOpacity, navigation, opacity, scale]);

  const animatedLogoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const loaderStyle = useAnimatedStyle(() => ({
    opacity: loaderOpacity.value,
  }));

  return (
    <View style={[styles.container, { paddingHorizontal: isTablet ? 32 : 20 }]}>
      <StatusBar barStyle="light-content" />

      <Animated.View style={[styles.centerContainer, animatedLogoStyle]}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoCross}>✚</Text>
        </View>

        <Text style={[styles.title, isTablet && styles.titleLarge]}>
          MediCare BJ
        </Text>
        <Text style={[styles.subtitle, { maxWidth: isTablet ? 520 : 320 }]}>
          Votre santé, numérique et sécurisée
        </Text>
      </Animated.View>

      <Animated.View style={[styles.loaderContainer, loaderStyle]}>
        <View style={styles.loaderDot} />
      </Animated.View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 60,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logoCross: {
    fontSize: 36,
    color: COLORS.WHITE,
    fontWeight: "700",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.WHITE,
    marginTop: 10,
  },
  titleLarge: {
    fontSize: 36,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.MUTED,
    marginTop: 6,
    textAlign: "center",
  },
  loaderContainer: {
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.WHITE,
  },
});
