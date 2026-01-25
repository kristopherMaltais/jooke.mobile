import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import GameSelector from "../screens/game/GameSelector";

export type GameStackParamList = {
  gameSelector: undefined;
};

export const GameNavigation: React.FC = () => {
  const Stack = createNativeStackNavigator<GameStackParamList>();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="gameSelector" component={GameSelector} />
    </Stack.Navigator>
  );
};
