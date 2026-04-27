import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function AdminHomePlaceholder() {
  const { contentWidth } = useResponsiveLayout();

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.card, { width: contentWidth, maxWidth: 760 }]}>
        <Text style={styles.title}>Espace administration</Text>
        <Text style={styles.subtitle}>
          Le tableau de bord administrateur sera rendu ici avec un affichage
          optimisé pour tous les écrans.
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
