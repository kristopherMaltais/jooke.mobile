import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { COLORS } from "../../../../contexts/theme/colors";

type PartPassBannerProps = {
  onPress: () => void;
};

export const PartyPassBanner: React.FC<PartPassBannerProps> = ({ onPress }) => {
  const { t } = useTranslation();

  const [timeRemaining, setTimeRemaining] = useState<string>("48");
  return (
    <TouchableOpacity style={styles.partyPassContainer} activeOpacity={0.8} onPress={onPress}>
      <View style={styles.passBadge}>
        <Text style={styles.passTime}>{timeRemaining}h</Text>
      </View>
      <View style={styles.passContent}>
        <Text style={styles.passTitle}>{t("gameSetup:createGame.partyPassBanner.title")}</Text>
        <Text style={styles.passSub}>{t("gameSetup:createGame.partyPassBanner.message")}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  partyPassContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    backgroundColor: COLORS.purpleGlass,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderStyle: "dashed",
  },
  passBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 12,
  },
  passTime: {
    color: COLORS.purpleDark,
    fontWeight: "900",
    fontSize: 12,
  },
  passContent: {
    flex: 1,
  },
  passTitle: {
    color: COLORS.primary,
    fontWeight: "bold",
    fontSize: 12,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  passSub: {
    color: COLORS.white,
    opacity: 0.8,
    fontSize: 12,
  },
});
