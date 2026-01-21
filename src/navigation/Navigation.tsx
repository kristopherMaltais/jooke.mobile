import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { Welcome } from "../screens/gameSetup/Welcome";

export type RootStackParamList = {
  gameSetup: undefined;
};

const Stack = createNativeStackNavigator();

export const Navigation: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="gameSetup" component={Welcome} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
