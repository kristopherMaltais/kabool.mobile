import SelectionTester from "@/src/components/Selection";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

export type RootStackParamList = {
  game: undefined;
};

export const GameNavigation: React.FC = () => {
  const Stack = createNativeStackNavigator<RootStackParamList>();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="game" component={SelectionTester} />
    </Stack.Navigator>
  );
};
