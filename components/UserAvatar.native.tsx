import React from "react";
import { Text, View, StyleSheet } from "react-native";

type Props = { name: string; size?: "xs" | "sm" | "md" | "lg" | "xl" };

export function UserAvatar({ name, size = "md" }: Props) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  const sizes: Record<string, any> = {
    xs: { w: 28, h: 28, font: 10 },
    sm: { w: 36, h: 36, font: 12 },
    md: { w: 44, h: 44, font: 14 },
    lg: { w: 64, h: 64, font: 18 },
    xl: { w: 96, h: 96, font: 22 },
  };
  const s = sizes[size];

  return (
    <View
      style={[
        styles.container,
        { width: s.w, height: s.h, borderRadius: s.w / 2 },
      ]}
    >
      <Text style={[styles.text, { fontSize: s.font }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#EAF4F7",
    alignItems: "center",
    justifyContent: "center",
  },
  text: { color: "#1A6B8A", fontWeight: "700" },
});

export default UserAvatar;
