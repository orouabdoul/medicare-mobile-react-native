import React from "react";
import { ScrollView, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useResponsiveLayout } from "../hooks/use-responsive-layout";
import { COLORS } from "../theme/colors";

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  scroll?: boolean;
  centered?: boolean;
  backgroundColor?: string;
  edges?: Array<'top' | 'right' | 'bottom' | 'left'>;
};

export function SafeScreen({ 
  children, 
  style, 
  scroll = true, 
  centered = false,
  backgroundColor = COLORS.BG,
  edges = ['top', 'bottom'],
}: Props) {
  const { horizontalPadding, spacing } = useResponsiveLayout();

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor,
  };

  const contentStyle: ViewStyle = {
    paddingHorizontal: horizontalPadding,
    gap: spacing.md,
    ...(centered && { alignItems: 'center' }),
  };

  if (scroll) {
    return (
      <SafeAreaView style={[containerStyle, style]} edges={edges}>
        <ScrollView
          contentContainerStyle={[contentStyle, { flexGrow: 1 }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[containerStyle, contentStyle, style]} edges={edges}>
      {children}
    </SafeAreaView>
  );
}

export default SafeScreen;
