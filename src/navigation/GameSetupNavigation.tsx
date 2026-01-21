import { Welcome } from "../screens/gameSetup/Welcome";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

export type GameSetupStackParamList = {
  welcome: undefined;
};

export const GameSetupNavigation: React.FC = () => {
  const Stack = createNativeStackNavigator<GameSetupStackParamList>();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="welcome" component={Welcome} />
    </Stack.Navigator>
  );
};
