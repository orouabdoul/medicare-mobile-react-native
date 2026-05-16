import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
    Animated,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useResponsiveLayout } from "../../hooks/use-responsive-layout";
import { COLORS } from "../../theme/colors";

const SplashScreen = () => {
  const router = useRouter();
  const {
    horizontalPadding,
    verticalPadding,
    spacing,
    typography,
    iconSizes,
    isTablet,
    isSmall,
  } = useResponsiveLayout();
  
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

  const logoSize = isSmall ? iconSizes.xxl * 2 : isTablet ? iconSizes.xxl * 2.5 : iconSizes.xxl * 2.2;
  const crossSize = isSmall ? typography.h2 : isTablet ? typography.h1 * 1.3 : typography.h1;

  return (
    <View style={[
      styles.container,
      {
        backgroundColor: COLORS.PRIMARY,
        paddingHorizontal: horizontalPadding,
        paddingVertical: verticalPadding * 2,
      }
    ]}>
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
        <View style={[
          styles.logoCircle,
          {
            width: logoSize,
            height: logoSize,
            borderRadius: logoSize / 2,
            backgroundColor: "rgba(255,255,255,0.15)",
            marginBottom: spacing.lg,
          }
        ]}>
          <Text style={[
            styles.logoCross,
            {
              fontSize: crossSize,
              color: COLORS.WHITE,
            }
          ]}>✚</Text>
        </View>

        <Text style={[
          styles.title,
          {
            fontSize: isSmall ? typography.h3 : isTablet ? typography.h1 * 1.3 : typography.h2,
            color: COLORS.WHITE,
            marginTop: spacing.sm,
          }
        ]}>
          MediCare BJ
        </Text>
        <Text style={[
          styles.subtitle,
          {
            fontSize: typography.body,
            color: COLORS.TEXT_MUTED,
            marginTop: spacing.xs,
            maxWidth: isTablet ? 520 : 320,
          }
        ]}>
          Votre santé, numérique et sécurisée
        </Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.loaderContainer,
          {
            opacity: loaderOpacity,
            height: spacing.xxxl + spacing.sm,
          }
        ]}
      >
        <View style={[
          styles.loaderDot,
          {
            width: spacing.sm + 2,
            height: spacing.sm + 2,
            borderRadius: (spacing.sm + 2) / 2,
            backgroundColor: COLORS.WHITE,
          }
        ]} />
      </Animated.View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoCircle: {
    justifyContent: "center",
    alignItems: "center",
  },
  logoCross: {
    fontWeight: "700",
  },
  title: {
    fontWeight: "700",
  },
  subtitle: {
    textAlign: "center",
  },
  loaderContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  loaderDot: {},
});
