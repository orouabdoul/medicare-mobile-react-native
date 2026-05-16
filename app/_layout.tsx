import { Stack } from "expo-router";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { enableScreens } from "react-native-screens";
import { ChatProvider } from "../src/context/ChatContext";

enableScreens();

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ChatProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen
            name="auth"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="medecin"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="patient"
            options={{
              headerShown: false,
            }}
          />
        </Stack>
      </ChatProvider>
    </GestureHandlerRootView>
  );
}
