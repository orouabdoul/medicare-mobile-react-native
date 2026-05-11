import { Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="splash_screen"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="landing"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="onboarding_screen"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="login_screen"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="register_screen"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="register_pro_screen"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
