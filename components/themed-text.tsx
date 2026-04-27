import React from "react";
import {
    StyleSheet,
    Text,
    type StyleProp,
    type TextProps,
    type TextStyle,
} from "react-native";

import { useThemeColor } from "@/hooks/use-theme-color";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: "default" | "title" | "defaultSemiBold" | "subtitle" | "link";
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "default",
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, "text");

  const typeStyle: StyleProp<TextStyle> =
    type === "title"
      ? styles.title
      : type === "defaultSemiBold"
        ? styles.defaultSemiBold
        : type === "subtitle"
          ? styles.subtitle
          : type === "link"
            ? styles.link
            : styles.default;

  return <Text style={[{ color }, typeStyle, style]} {...rest} />;
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  link: {
    fontSize: 16,
    lineHeight: 30,
    color: "#0a7ea4",
  },
});
