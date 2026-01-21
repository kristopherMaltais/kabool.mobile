import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { GameNavigation } from "./GameNavigation";
import { SetupNavigation } from "./SetupNavigation";

export type RootStackParamList = {
  setup: undefined;
  game: undefined;
};

export const Navigation: React.FC = () => {
  const Stack = createNativeStackNavigator<RootStackParamList>();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="setup" component={SetupNavigation} />
        <Stack.Screen name="game" component={GameNavigation} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
