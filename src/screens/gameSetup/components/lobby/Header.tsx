import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { COLORS } from "../../../../contexts/theme/colors";

type HeaderProps = {
  handleStartGame: () => void;
};

const ROUND_OPTIONS = [5, 10, 15];

export const Header: React.FC<HeaderProps> = ({ handleStartGame }) => {
  const { t } = useTranslation();
  const [roundCount, setRoundCount] = useState(5);
  const gameMode = "TOURNOI";

  return (
    <View style={styles.adminBanner}>
      <View style={styles.bannerContent}>
        <View style={styles.leftGroup}>
          <Text style={styles.gameModeLabel}>{gameMode}</Text>

          <View style={styles.marblesContainer}>
            {ROUND_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt}
                onPress={() => setRoundCount(opt)}
                style={[styles.marble, roundCount === opt ? styles.marbleActive : styles.marbleInactive]}
              >
                <Text
                  style={[styles.marbleText, roundCount === opt ? styles.marbleTextActive : styles.marbleTextInactive]}
                >
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
            <Text style={styles.toursLabel}>{t("gameSetup:lobby:turns")}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.playButton} onPress={handleStartGame}>
          <Text style={styles.playButtonText}>{t("gameSetup:lobby:play")}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  adminBanner: {
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  bannerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  leftGroup: { flexDirection: "row", alignItems: "center" },
  gameModeLabel: {
    color: COLORS.primary,
    fontWeight: "900",
    fontSize: 12,
    letterSpacing: 1,
    marginRight: 15,
  },
  marblesContainer: { flexDirection: "row", alignItems: "center" },
  marble: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
    borderWidth: 1,
  },
  marbleActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  marbleInactive: {
    borderColor: "rgba(255,255,255,0.3)",
  },
  marbleText: { fontSize: 10, fontWeight: "bold" },
  marbleTextActive: { color: "black" },
  marbleTextInactive: { color: "rgba(255,255,255,0.5)" },
  toursLabel: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 10,
    fontWeight: "bold",
    marginLeft: 2,
  },
  playButton: {
    backgroundColor: COLORS.green,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: COLORS.green,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  playButtonText: { color: "black", fontWeight: "bold", fontSize: 12 },
});
