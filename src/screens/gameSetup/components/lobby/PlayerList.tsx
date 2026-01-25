import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { COLORS } from "../../../../contexts/theme/colors";

type PlayerListProps = {};

const MOCK_PLAYERS = [
  { id: "1", name: "LaGrosseButch12", avatar: "L" },
  { id: "2", name: "Sam", avatar: "S" },
  { id: "3", name: "Jay", avatar: "J" },
  { id: "4", name: "Charlo", avatar: "C" },
  { id: "5", name: "Rivrognaise", avatar: "R" },
  { id: "6", name: "Boubou123", avatar: "B" },
  { id: "7", name: "JoComplot", avatar: "J" },
  { id: "8", name: "CharlieBrown", avatar: "C" },
];

export const PlayerList: React.FC<PlayerListProps> = () => {
  return (
    <View style={styles.playersContainer}>
      <Text style={styles.playersTitle}>{MOCK_PLAYERS.length} JOUEURS PRÊTS</Text>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.pillsWrapper}>
          {MOCK_PLAYERS.map((player) => (
            <TouchableOpacity key={player.id} activeOpacity={0.8} style={styles.playerPill}>
              <View style={styles.pillAvatar}>
                <Text style={styles.pillAvatarText}>{player.avatar}</Text>
              </View>
              <Text style={styles.pillName}>{player.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  playersContainer: {
    marginTop: 10,
    flex: 1,
  },
  playersTitle: {
    marginBottom: 15,
    fontSize: 12,
    letterSpacing: 1,
    color: COLORS.white,
    opacity: 0.5,
    fontWeight: "bold",
  },

  pillsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: 10,
  },

  playerPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.glass,
    borderColor: COLORS.glassBorder,
    borderRadius: 50,
    padding: 6,
    paddingRight: 15,
    borderWidth: 1,
    marginBottom: 5,
  },

  pillAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  pillAvatarText: {
    color: COLORS.black,
    fontWeight: "bold",
    fontSize: 14,
  },

  pillName: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 12,
  },
});
