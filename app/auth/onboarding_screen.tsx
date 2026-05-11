import { useRouter } from "expo-router";
import React, { useRef } from "react";
import {
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";

const COLORS = {
  PRIMARY: "#1A6B8A",
  ACCENT: "#F4A836",
  WHITE: "#FFFFFF",
  DARK: "#1C2B3A",
  MUTED: "#8A9BB0",
};

const slides = [
  {
    id: "1",
    title: "Suivez votre dossier médical en un seul endroit",
    subtitle: "Partagez vos informations via un simple QR code",
    emoji: "🩺",
    color: COLORS.PRIMARY,
  },
  {
    id: "2",
    title: "Accès instantané à votre dossier",
    subtitle: "Partagez vos informations via un simple QR code",
    emoji: "📱",
    color: COLORS.PRIMARY,
  },
  {
    id: "3",
    title: "Payez vos soins facilement",
    subtitle: "MTN & Moov Money intégrés",
    emoji: "💳",
    color: COLORS.PRIMARY,
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useSharedValue(0);
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width - 32, 560);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleNext = (index: number) => {
    if (index < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: index + 1 });
    } else {
      router.replace("/auth/login_screen");
    }
  };

  const handleSkip = () => {
    router.replace("/auth/login_screen");
  };

  const renderItem = ({ item, index }: any) => (
    <View style={[styles.slide, { width }]}>
      <View
        style={[styles.illustration, { backgroundColor: item.color + "20" }]}
      >
        <View style={styles.emojiWrap}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
      </View>

      <Text style={[styles.title, { width: contentWidth }]}>{item.title}</Text>
      <Text style={[styles.subtitle, { width: contentWidth }]}>
        {item.subtitle}
      </Text>

      <Pagination />

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: item.color, width: contentWidth },
        ]}
        onPress={() => handleNext(index)}
      >
        <Text style={styles.buttonText}>
          {index === slides.length - 1 ? "Commencer" : "Suivant"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.skip} onPress={handleSkip}>
        <Text style={styles.skipText}>Passer</Text>
      </TouchableOpacity>
    </View>
  );

  const Pagination = () => (
    <View style={styles.pagination}>
      {slides.map((_, index) => {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const animatedStyle = useAnimatedStyle(() => {
          const opacity = interpolate(
            scrollX.value / width,
            [index - 1, index, index + 1],
            [0.3, 1, 0.3],
            Extrapolate.CLAMP,
          );

          const scale = interpolate(
            scrollX.value / width,
            [index - 1, index, index + 1],
            [0.8, 1.2, 0.8],
            Extrapolate.CLAMP,
          );

          return {
            opacity,
            transform: [{ scale }],
          };
        });

        return (
          <Animated.View key={index} style={[styles.dot, animatedStyle]} />
        );
      })}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },

  slide: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  illustration: {
    width: 200,
    height: 200,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },

  emojiWrap: {
    width: 120,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
  },

  emoji: {
    fontSize: 64,
    lineHeight: 90,
    textAlignVertical: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.DARK,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.MUTED,
    textAlign: "center",
    marginTop: 10,
  },

  button: {
    marginTop: 40,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
  },

  buttonText: {
    color: COLORS.WHITE,
    fontWeight: "600",
    fontSize: 15,
  },

  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 60,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.PRIMARY,
    marginHorizontal: 5,
  },

  skip: {
    width: "92%",
    maxWidth: 560,
    alignItems: "flex-end",
    marginTop: 18,
  },

  skipText: {
    color: COLORS.MUTED,
    fontSize: 14,
  },
});
