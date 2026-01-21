import { registerRootComponent } from "expo";
import React from "react";
import { Navigation } from "./src/navigation/Navigation";
import { ThemeContextProvider } from "./src/contexts/theme/ThemeContextProvider";
import { ServicesContextProvider } from "./src/contexts/services/ServicesContextProvider";
import { LocalizationContextProvider } from "./src/contexts/localization/LocalizationContextProvider";
import i18n from "./src/localization/i18n";

export default function App() {
  i18n.init;

  return (
    <ServicesContextProvider>
      <LocalizationContextProvider>
        <ThemeContextProvider>
          <Navigation />
        </ThemeContextProvider>
      </LocalizationContextProvider>
    </ServicesContextProvider>
  );
}

registerRootComponent(App);
