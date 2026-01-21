import { Welcome } from "@/src/screens/setup/Welcome";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { CreateGame } from "../screens/setup/CreateGame";
import { Lobby } from "../screens/setup/Lobby";

export type SetupStackParamList = {
  welcome: undefined;
  lobby: undefined;
  createGame: undefined;
};

export const SetupNavigation: React.FC = () => {
  const Stack = createNativeStackNavigator<SetupStackParamList>();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="welcome" component={Welcome} />
      <Stack.Screen name="lobby" component={Lobby} />
      <Stack.Screen name="createGame" component={CreateGame} />
    </Stack.Navigator>
  );
};
