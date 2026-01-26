import { registerRootComponent } from "expo";
import React from "react";
import { Navigation } from "./src/navigation/Navigation";
import { ThemeContextProvider } from "./src/contexts/theme/ThemeContextProvider";
import { ServicesContextProvider } from "./src/contexts/services/ServicesContextProvider";
import { LocalizationContextProvider } from "./src/contexts/localization/LocalizationContextProvider";
import i18n from "./src/localization/i18n";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PremiumContextProvider } from "./src/contexts/premium/PremiumContextProvider";
import { ModalPremium } from "./src/common/components/modals/PremiumModal";

export default function App() {
  i18n.init;

  return (
    <>
      <StatusBar barStyle="light-content" />
      <SafeAreaProvider>
        <PremiumContextProvider>
          <ServicesContextProvider>
            <LocalizationContextProvider>
              <ThemeContextProvider>
                <Navigation />
                <ModalPremium />
              </ThemeContextProvider>
            </LocalizationContextProvider>
          </ServicesContextProvider>
        </PremiumContextProvider>
      </SafeAreaProvider>
    </>
  );
}

registerRootComponent(App);
