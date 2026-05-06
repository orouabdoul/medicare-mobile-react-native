import React from "react";
import { ScrollView, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  scroll?: boolean;
};

export function SafeScreen({ children, style, scroll = true }: Props) {
  if (scroll) {
    return (
      <SafeAreaView style={[{ flex: 1 }, style]}>
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 16,
            alignItems: "center",
            gap: 12,
          }}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView
      style={[
        {
          flex: 1,
          paddingHorizontal: 16,
          alignItems: "center",
          gap: 12,
        },
        style,
      ]}
    >
      {children}
    </SafeAreaView>
  );
}

export default SafeScreen;
