import { Welcome } from "../screens/gameSetup/Welcome";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../contexts/theme/ThemeContextProvider";
import { CreateGame } from "../screens/gameSetup/CreateGame";
import { Lobby } from "../screens/gameSetup/Lobby";
import GameSelector from "../screens/game/GameSelector";
import ScoreBoard from "../screens/game/ScoreBoard";

export type GameSetupStackParamList = {
  welcome: undefined;
  createGame: undefined;
  lobby: undefined;
};

export const GameSetupNavigation: React.FC = () => {
  const Stack = createNativeStackNavigator<GameSetupStackParamList>();
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="welcome" component={Welcome} />
      <Stack.Screen name="createGame" component={CreateGame} />
      <Stack.Screen name="lobby" component={Lobby} />
    </Stack.Navigator>
  );
};
