import React, { useEffect, useState } from "react";
import * as Haptics from "expo-haptics";
import { Platform, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";
import { ScreenLayout } from "../ScreenLayout";
import { GameSetupStackParamList } from "../../navigation/GameSetupNavigation";
import { GameModeCarousel } from "./components/createGame/GameModeCarousel";
import { PartyPassBanner } from "./components/createGame/PartyPassBanner";
import { ModalPremium } from "../../common/components/modals/PremiumModal";
import { PrimaryButton } from "../../common/components/buttons/PrimaryButton";
import { COLORS } from "../../contexts/theme/colors";
import { usePremium } from "../../contexts/premium/PremiumContextProvider";

const GAME_MODES = [
  {
    id: "quick_free",
    title: "PARTIE RAPIDE",
    subtitle: "GRATUIT",
    emoji: "⚡",
    color: COLORS.cyan,
    desc: "5 mini-jeux en mode libre. Juste du fun instantané.",
    config: false,
    isPremium: false,
  },
  {
    id: "quick_premium",
    title: "PARTIE RAPIDE",
    subtitle: "PREMIUM",
    emoji: "👑",
    color: COLORS.pink,
    desc: "Tous les jeux débloqués en mode libre, encore plus de fun!",
    config: false,
    isPremium: true,
  },
  {
    id: "tournament",
    title: "TOURNOI",
    subtitle: "PREMIUM",
    emoji: "🏆",
    color: COLORS.primary,
    desc: "Tous les jeux débloqués avec classement et podium. Que le meilleur gagne.",
    config: true,
    isPremium: true,
  },
];

type CreateGameNavigationProp = NativeStackScreenProps<GameSetupStackParamList, "createGame">;

export const CreateGame: React.FC<CreateGameNavigationProp> = ({ navigation }) => {
  const [activeGameModeIndex, setActiveGameModeIndex] = useState<number>(0);
  const [isPremiumModalVisible, setIsPremiumModalVisible] = useState<boolean>(false);
  const { unlockPremium } = usePremium();
  const { t } = useTranslation();

  useEffect(() => {
    if (Platform.OS !== "web") Haptics.selectionAsync();
  }, [activeGameModeIndex]);

  const navigateToLobby = () => navigation.navigate("lobby");

  const onButtonPress = () => {
    if (GAME_MODES[activeGameModeIndex].isPremium) {
      setIsPremiumModalVisible(true);
    } else {
      navigateToLobby();
    }
  };

  const onPremiumModalConfirm = () => {
    setIsPremiumModalVisible(false);
    navigateToLobby();
  };

  return (
    <ScreenLayout>
      <PartyPassBanner onPress={() => setIsPremiumModalVisible((prev: boolean) => !prev)} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>JOUER</Text>
        <Text style={styles.headerSub}>Swipe pour choisir</Text>
      </View>
      <View style={styles.carouselContainer}>
        <GameModeCarousel
          gameModes={GAME_MODES}
          activeGameModeIndex={activeGameModeIndex}
          onChangeGameMode={(index: number) => setActiveGameModeIndex(index)}
        />
      </View>
      <View style={styles.bottomSection}>
        <PrimaryButton
          label={t(`gameSetup:createGame.${GAME_MODES[activeGameModeIndex].isPremium ? "unlockPremium" : "startGame"}`)}
          onPress={onButtonPress}
        />
      </View>
      <ModalPremium
        onCancel={() => setIsPremiumModalVisible(false)}
        onConfirm={unlockPremium}
        isVisible={isPremiumModalVisible}
        onRestore={() => {}}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 70,
  },
  headerTitle: {
    fontSize: 12,
    letterSpacing: 1,
    color: COLORS.white,
    opacity: 0.5,
    fontWeight: "bold",
  },
  headerSub: { fontSize: 24, color: COLORS.white, fontWeight: "300" },
  carouselContainer: {
    height: 380,
    justifyContent: "center",
    marginHorizontal: -16,
  },
  bottomSection: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    paddingBottom: 20,
    alignItems: "center",
  },
});
