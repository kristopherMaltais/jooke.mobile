import React from "react";
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../../../contexts/theme/colors";

const { width } = Dimensions.get("window");

export const CARD_WIDTH = width * 0.75;
const SPACING = 10;
export const SNAP_INTERVAL = CARD_WIDTH + SPACING * 2;
export const SPACER_WIDTH = (width - SNAP_INTERVAL) / 2;

type GameModeCardProps = {
  item: any;
  index: number;
  isActive: boolean;
  scrollX: Animated.Value;
  onPress: () => void;
};

export const GameModeCard: React.FC<GameModeCardProps> = ({ item, index, isActive, scrollX, onPress }) => {
  if (!item.title) {
    return <View style={{ width: SPACER_WIDTH }} />;
  }

  const inputRange = [(index - 2) * SNAP_INTERVAL, (index - 1) * SNAP_INTERVAL, index * SNAP_INTERVAL];

  const scale = scrollX.interpolate({
    inputRange,
    outputRange: [0.9, 1.05, 0.9],
    extrapolate: "clamp",
  });

  const opacity = scrollX.interpolate({
    inputRange,
    outputRange: [0.4, 1, 0.4],
    extrapolate: "clamp",
  });

  return (
    <Animated.View style={[styles.cardContainer, { transform: [{ scale }], opacity }]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        style={[
          styles.card,
          isActive && {
            borderColor: item.color,
            borderWidth: 2,
            shadowColor: item.color,
            shadowOpacity: 0.5,
            shadowRadius: 15,
          },
        ]}
      >
        <View
          style={[
            styles.iconCircle,
            {
              backgroundColor: isActive ? item.color : "rgba(255,255,255,0.1)",
            },
          ]}
        >
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>

        <Text style={[styles.cardTitle, isActive && { color: item.color }]}>{item.title}</Text>
        <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
        <View style={styles.divider} />
        <Text style={styles.cardDesc}>{item.desc}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: SNAP_INTERVAL,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: CARD_WIDTH,
    height: 320,
    backgroundColor: COLORS.glass,
    borderColor: COLORS.glassBorder,
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  emoji: { fontSize: 40 },
  cardTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.white,
    textTransform: "uppercase",
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.white,
    opacity: 0.5,
    letterSpacing: 1,
    marginBottom: 15,
  },
  divider: {
    width: 40,
    height: 2,
    backgroundColor: COLORS.white,
    opacity: 0.5,
    marginBottom: 15,
  },
  cardDesc: {
    color: COLORS.white,
    opacity: 0.8,
    textAlign: "center",
    fontSize: 14,
  },
});
