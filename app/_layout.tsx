// src/navigation/AppNavigator.tsx

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import AdminNavigator from "./admin/(tabs)/_layout_admin";
import AuthNavigator from "./auth/_layout";
import MedecinNavigator from "./medecin/(tabs)/_layout_medecin";
import PatientNavigator from "./patient/(tabs)/_layout_patient";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="Patient" component={PatientNavigator} />
      <Stack.Screen name="Medecin" component={MedecinNavigator} />
      <Stack.Screen name="Admin" component={AdminNavigator} />
    </Stack.Navigator>
  );
}
