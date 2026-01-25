import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Pressable } from "react-native";
import { COLORS } from "../../../contexts/theme/colors";

type JoinGameProps = {
  onJoinGame: () => void;
};

export const JoinGame: React.FC<JoinGameProps> = ({ onJoinGame }) => {
  const CODE_LENGTH = 6;
  const [gameId, setGameId] = useState("");
  const { t } = useTranslation();

  const inputRef = useRef<TextInput>(null);

  const isReady = gameId.length === CODE_LENGTH;

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePressContainer = () => {
    inputRef.current?.focus();
  };

  const renderCodeInputs = () => {
    const letters = gameId.padEnd(CODE_LENGTH, "_").split("");
    return (
      <View style={styles.codeRow}>
        {letters.map((char, index) => (
          <View key={index} style={styles.codeBox}>
            <Text style={[styles.codeChar, char !== "_" && styles.activeChar]}>{char !== "_" ? char : " "}</Text>
            <View style={[styles.underscore, char !== "_" && { backgroundColor: COLORS.primary, opacity: 1 }]} />
          </View>
        ))}
      </View>
    );
  };

  return (
    <Pressable style={styles.joinContainer} onPress={handlePressContainer}>
      <TextInput
        ref={inputRef}
        value={gameId}
        onChangeText={(text) => setGameId(text.toUpperCase().slice(0, CODE_LENGTH))}
        keyboardType="numeric"
        maxLength={CODE_LENGTH}
        style={styles.hiddenInput}
        keyboardAppearance="dark"
        caretHidden={true}
        contextMenuHidden={true}
        onKeyPress={({ nativeEvent }) => {
          if (nativeEvent.key === "Backspace" && isReady) {
            setGameId((prev) => prev.slice(0, -1));
          }
        }}
      />

      <View style={styles.displayArea}>
        {isReady ? (
          <TouchableOpacity
            onPress={onJoinGame}
            activeOpacity={0.7}
            style={styles.buttonWrapper}
            onPressIn={(e) => e.stopPropagation()}
          >
            <Text style={styles.neonGoldButton}>{t("gameSetup:welcome.join", "REJOINDRE")}</Text>
            <Text style={styles.subCodeText}>CODE: {gameId}</Text>
          </TouchableOpacity>
        ) : (
          renderCodeInputs()
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  joinContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    height: 80,
  },
  displayArea: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 320,
  },
  codeBox: {
    alignItems: "center",
    width: 40,
  },
  codeChar: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 6,
  },
  activeChar: {
    color: COLORS.white,
  },
  underscore: {
    height: 2,
    backgroundColor: COLORS.white,
    opacity: 0.2,
    width: "80%",
    borderRadius: 2,
  },

  buttonWrapper: {
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    width: "100%",
  },
  neonGoldButton: {
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: 2,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  subCodeText: {
    color: COLORS.white,
    opacity: 0.5,
    fontSize: 12,
    marginTop: 5,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  hiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
    bottom: -100,
  },
});
