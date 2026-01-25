import React from "react";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../contexts/theme/ThemeContextProvider";
import { GameSetupStackParamList } from "../../navigation/GameSetupNavigation";
import { ScreenLayout } from "../ScreenLayout";
import { JoinGame } from "./components/JoinGame";
import { PrimaryButton } from "../../common/components/buttons/PrimaryButton";

type WelcomeNavigationProp = NativeStackScreenProps<
  GameSetupStackParamList,
  "welcome"
>;

export const Welcome: React.FC<WelcomeNavigationProp> = ({ navigation }) => {
  const { getIcon } = useTheme();
  const { height } = useWindowDimensions();
  const { t } = useTranslation();

  const onCreateGame = () => {
    navigation.navigate("createGame");
  };

  const onJoinGame = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "lobby" }],
    });
  };

  return (
    <ScreenLayout>
      <View style={styles.top}>
        <Image
          source={getIcon("logo")}
          style={{
            width: height * 0.3,
            resizeMode: "contain",
          }}
        />
      </View>

      <View style={styles.middle}>
        <PrimaryButton
          label={t("gameSetup:welcome.createGame")}
          onPress={onCreateGame}
        />
      </View>

      <View style={styles.bottom}>
        <JoinGame onJoinGame={onJoinGame} />
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  top: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  middle: {
    flex: 1,
    justifyContent: "center",
  },

  bottom: {
    flex: 3,
    justifyContent: "flex-start",
    paddingHorizontal: 16,
  },
});
