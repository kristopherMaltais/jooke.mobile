import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Keyboard } from "react-native";
import { useTranslation } from "react-i18next";
import { COLORS } from "../../../../contexts/theme/colors";

type CreatePlayerProps = {
  handleCreatePlayer: () => void;
};

export const CreatePlayer: React.FC<CreatePlayerProps> = ({ handleCreatePlayer }) => {
  const { t } = useTranslation();
  const [isReady, setIsReady] = useState(false);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [myName, setMyName] = useState("");

  const handleCamera = () => {
    if (!isReady) {
      console.log("Open Camera");
    }
  };

  const toggleReady = () => {
    if (myName.trim().length > 0) {
      setIsReady(!isReady);
      Keyboard.dismiss();
    }
  };

  return (
    <View style={[styles.playerCard, isReady && styles.playerCardReady]}>
      <TouchableOpacity onPress={handleCamera} disabled={isReady} style={styles.cardAvatar}>
        {hasPhoto ? (
          <View style={styles.mockPhoto} />
        ) : (
          <Text style={{ fontSize: 22, opacity: 0.6, color: COLORS.white }}>+</Text>
        )}
      </TouchableOpacity>

      <View style={styles.cardInputContainer}>
        <Text style={styles.inputLabel}>{t("gameSetup:lobby.pseudo")}</Text>
        <TextInput
          style={[styles.cardInput, isReady && { color: COLORS.primary }]}
          placeholder={t("gameSetup:lobby.pseudoPlaceholder")}
          placeholderTextColor="rgba(255,255,255,0.5)"
          value={myName}
          onChangeText={setMyName}
          maxLength={12}
          editable={!isReady}
          returnKeyType="done"
          keyboardAppearance="dark"
          onSubmitEditing={toggleReady}
        />
      </View>

      <TouchableOpacity
        onPress={toggleReady}
        disabled={myName.trim().length === 0}
        style={[styles.cardActionBtn, myName.trim().length === 0 && { opacity: 0.3 }]}
      >
        <Text style={styles.btnIcon}>{isReady ? "X" : "GO"}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  playerCard: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: COLORS.glass,
    borderColor: COLORS.glassBorder,
    height: 80,
    borderRadius: 24,
    padding: 10,
    borderWidth: 1,
  },
  playerCardReady: {
    backgroundColor: COLORS.purpleGlass,
  },

  cardAvatar: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  mockPhoto: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
    backgroundColor: "#ddd",
  },

  cardInputContainer: { flex: 1, justifyContent: "center" },
  inputLabel: {
    color: COLORS.white,
    opacity: 0.5,
    letterSpacing: 1,
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 2,
  },
  cardInput: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "bold",
    height: 30,
    padding: 0,
  },

  cardActionBtn: {
    width: 50,
    height: 50,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  btnIcon: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "400",
  },
});
