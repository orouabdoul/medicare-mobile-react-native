import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";

export default function AdminExplorePlaceholder() {
  const { contentWidth } = useResponsiveLayout();

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.card, { width: contentWidth, maxWidth: 760 }]}>
        <Text style={styles.title}>Pilotage & supervision</Text>
        <Text style={styles.subtitle}>
          Cette section regroupera les contrôles d’accès, audits, validations et
          indicateurs globaux.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8EDF2",
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1C2B3A",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    lineHeight: 22,
  },
});
