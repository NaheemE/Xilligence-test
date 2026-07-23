import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

const useStyles = (
  titleSize?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6",
  secondary?: boolean,
  black?: boolean,
) => {
  const colors = useThemeStore((state) => state.colors);
  const fontSize = () => {
    switch (titleSize) {
      case "h1":
        return 22;
      case "h2":
        return 20;
      case "h3":
        return 18;
      case "h4":
        return 16;
      case "h5":
        return 14;
      case "h6":
        return 12;
      default:
        return 16;
    }
  };

  return StyleSheet.create({
    textStyle: {
      fontWeight: secondary ? "500" : "bold",
      fontSize: fontSize(),
      color: secondary ? "grey" : black ? "#000" : colors.text,
    },
  });
};

export default useStyles;
