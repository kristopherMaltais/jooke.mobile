import React, { useTransition } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../../../../contexts/theme/colors";
import { useTranslation } from "react-i18next";

type RoomCodeProps = {};

export const RoomCode: React.FC<RoomCodeProps> = () => {
  const { t } = useTranslation();
  const handleShowQR = () => {};
  return (
    <View style={styles.roomHeaderRow}>
      <View>
        <Text style={styles.roomLabel}>{t("gameSetup:lobby.pin")}</Text>
        <Text style={styles.roomCodeBig}>{123456}</Text>
      </View>

      <TouchableOpacity style={styles.qrButton} onPress={handleShowQR} activeOpacity={0.7}>
        <View style={styles.qrIconSquares}>
          <View style={styles.qrRow}>
            <View style={styles.qrDot} />
            <View style={styles.qrDot} />
          </View>
          <View style={styles.qrRow}>
            <View style={styles.qrDot} />
            <View style={styles.qrDot} />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  roomHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  roomLabel: {
    fontSize: 12,
    letterSpacing: 1,
    color: COLORS.white,
    opacity: 0.5,
    fontWeight: "bold",
  },
  roomCodeBig: {
    color: COLORS.white,
    fontSize: 40,
    fontWeight: "bold",
    letterSpacing: 6,
  },

  qrButton: {
    width: 50,
    height: 50,
    backgroundColor: COLORS.glass,
    borderColor: COLORS.glassBorder,
    borderWidth: 1,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  qrIconSquares: { opacity: 0.8 },
  qrRow: { flexDirection: "row" },
  qrDot: {
    width: 8,
    height: 8,
    backgroundColor: COLORS.white,
    margin: 2,
    borderRadius: 1,
  },
});
