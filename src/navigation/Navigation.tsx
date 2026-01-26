import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { GameSetupNavigation } from "./GameSetupNavigation";
import { GameNavigation } from "./GameNavigation";
import { View } from "react-native";

export type RootStackParamList = {
  gameSetup: undefined;
  game: undefined;
};

const Stack = createNativeStackNavigator();

export const Navigation: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#2D033B" },
        }}
      >
        <Stack.Screen name="gameSetup" component={GameSetupNavigation} />
        <Stack.Screen name="game" component={GameNavigation} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
