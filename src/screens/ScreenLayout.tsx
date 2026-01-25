import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { useTheme } from "../contexts/theme/ThemeContextProvider";
import { StatusBar, StyleSheet } from "react-native";
import { COLORS } from "../contexts/theme/colors";

export const ScreenLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useTheme();

  return (
    <LinearGradient style={styles.container} colors={COLORS.background as never}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaContainer} edges={["top"]}>
        {children}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  safeAreaContainer: {
    flex: 1,
    marginTop: 20,
  },
});
