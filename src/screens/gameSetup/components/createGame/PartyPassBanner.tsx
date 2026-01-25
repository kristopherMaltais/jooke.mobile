import { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { COLORS } from "../../../../contexts/theme/colors";
import { usePremium } from "../../../../contexts/premium/PremiumContextProvider";
import { PremiumType } from "../../../../common/models/premiumType";

type PartPassBannerProps = {
  onPress: () => void;
};

export const PartyPassBanner: React.FC<PartPassBannerProps> = ({ onPress }) => {
  const { t } = useTranslation();
  const { pricePartyPass, purchaseDate, premiumType, isPremiumUnlocked } = usePremium();
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    console.log(isPremiumUnlocked);
    console.log(premiumType);
    console.log(purchaseDate);

    if (!isPremiumUnlocked || premiumType !== PremiumType.PARTY_PASS_48 || !purchaseDate) {
      return;
    }

    const calculateTime = () => {
      const now = new Date().getTime();
      const expiry = new Date(purchaseDate).getTime() + 48 * 60 * 60 * 1000;
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft("00:00:00");
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      // Formatage 00:00:00
      const hDisplay = hours < 10 ? `0${hours}` : hours;
      const mDisplay = minutes < 10 ? `0${minutes}` : minutes;
      const sDisplay = seconds < 10 ? `0${seconds}` : seconds;

      setTimeLeft(`${hDisplay}:${mDisplay}:${sDisplay}`);
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [purchaseDate, isPremiumUnlocked, premiumType]);

  const isActive = isPremiumUnlocked && premiumType === PremiumType.PARTY_PASS_48;

  return (
    <TouchableOpacity style={styles.partyPassContainer} activeOpacity={0.8} onPress={onPress}>
      <View style={styles.passBadge}>
        <Text style={styles.passTime}>48h</Text>
      </View>
      <View style={styles.passContent}>
        <Text style={styles.passTitle}>
          {isActive
            ? t("gameSetup:createGame.partyPassBanner.active", "Pass Actif")
            : t("gameSetup:createGame.partyPassBanner.title")}
        </Text>
        <Text style={styles.passSub}>
          {isActive
            ? t("gameSetup:createGame.partyPassBanner.enjoy", "Profite du party !")
            : t("gameSetup:createGame.partyPassBanner.message", { price: pricePartyPass })}
        </Text>
      </View>

      {isActive && (
        <View style={styles.timerContainer}>
          <Text style={styles.timerLabel}>{t("common:remaining", "Reste")}</Text>
          <Text style={styles.timerValue}>{timeLeft}</Text>
        </View>
      )}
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
  timerContainer: {
    alignItems: "flex-end",
    marginLeft: 10,
  },
  timerLabel: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  timerValue: {
    color: COLORS.white,
    fontFamily: "monospace", // Pour éviter que le texte bouge à chaque seconde
    fontWeight: "bold",
    fontSize: 14,
  },
});
