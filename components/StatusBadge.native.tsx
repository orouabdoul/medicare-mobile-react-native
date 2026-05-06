import React from "react";
import { Text, View, StyleSheet } from "react-native";

type Props = { status: string; label?: string };

export function StatusBadge({ status, label }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{label ?? status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F3F6F9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  text: { color: "#1C2B3A", fontSize: 12, fontWeight: "600" },
});

export default StatusBadge;
