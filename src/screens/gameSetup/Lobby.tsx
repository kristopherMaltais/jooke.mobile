import React from "react";
import { StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";
import { ScreenLayout } from "../ScreenLayout";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { GameSetupStackParamList } from "../../navigation/GameSetupNavigation";
import { Header } from "./components/lobby/Header";
import { CreatePlayer } from "./components/lobby/CreatePlayer";
import { RoomCode } from "./components/lobby/RoomCode";
import { PlayerList } from "./components/lobby/PlayerList";

type LobbyNavigationProp = NativeStackScreenProps<GameSetupStackParamList, "lobby">;

export const Lobby: React.FC<LobbyNavigationProp> = ({ navigation }) => {
  const { t } = useTranslation();

  const handleStartGame = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "game" as never }],
    });
  };

  return (
    <ScreenLayout>
      <Header handleStartGame={handleStartGame} />
      <View style={styles.setupSection}>
        <RoomCode />
        <CreatePlayer handleCreatePlayer={() => {}} />
      </View>
      <PlayerList />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  setupSection: {
    paddingVertical: 20,
  },
});
