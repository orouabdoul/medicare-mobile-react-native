import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
    Animated,
    StatusBar,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

const COLORS = {
  PRIMARY: "#1A6B8A",
  WHITE: "#FFFFFF",
  MUTED: "#B0C4D4",
};

const SplashScreen = () => {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const opacity = React.useRef(new Animated.Value(0)).current;
  const scale = React.useRef(new Animated.Value(0.8)).current;
  const loaderOpacity = React.useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(loaderOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(loaderOpacity, {
          toValue: 0.3,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    const timer = setTimeout(() => {
      router.replace("/auth/login_screen");
    }, 3000);

    return () => clearTimeout(timer);
  }, [loaderOpacity, opacity, scale, router]);

  return (
    <View style={[styles.container, { paddingHorizontal: isTablet ? 32 : 20 }]}>
      <StatusBar barStyle="light-content" />

      <Animated.View
        style={[
          styles.centerContainer,
          {
            opacity,
            transform: [{ scale }],
          },
        ]}
      >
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

      <Animated.View
        style={[styles.loaderContainer, { opacity: loaderOpacity }]}
      >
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
