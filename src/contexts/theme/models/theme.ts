import { ColorValue } from "react-native";

export type Theme = {
  gradient: readonly [ColorValue, ColorValue, ...ColorValue[]];
};
