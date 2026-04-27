// src/navigation/AuthNavigator.tsx


import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import LoginScreen from "./login_screen";
import OnboardingScreen from "./onboarding_screen";
import RegisterProScreen from "./register_pro_screen";
import RegisterScreen from "./register_screen";
import SplashScreen from "./splash_screen";

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="RegisterPro" component={RegisterProScreen} />
    </Stack.Navigator>
  );
}
