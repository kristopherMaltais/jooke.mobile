import { useEffect, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Animated, useWindowDimensions } from "react-native";
import { COLORS } from "../../../contexts/theme/colors";

type PrimaryButtonProps = {
  onPress: () => void;
  label: string;
};
export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ onPress, label }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const { height } = useWindowDimensions();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);
  return (
    <View style={styles.createButtonContainer}>
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          style={{ ...styles.buttonPrimary, paddingHorizontal: height * 0.08 }}
          onPress={onPress}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonPrimaryText}>{label}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  createButtonContainer: {
    alignItems: "center",
  },

  buttonPrimary: {
    backgroundColor: COLORS.primary,
    paddingVertical: 20,
    borderRadius: 50,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },

  buttonPrimaryText: {
    color: COLORS.purpleDark,
    fontSize: 20,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});
