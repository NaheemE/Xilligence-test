import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

const useStyles = (titleSize?: "h1" | "h2" | "h3", secondary?: boolean) => {
  const colors = useThemeStore((state) => state.colors);
  const fontSize = () => {
    switch (titleSize) {
      case "h1":
        return 22;
      case "h2":
        return 20;
      case "h3":
        return 18;
      default:
        return 16;
    }
  };

  return StyleSheet.create({
    textStyle: {
      fontWeight: secondary ? "500" : "bold",
      fontSize: fontSize(),
      color: secondary ? "grey" : colors.text,
    },
  });
};

export default useStyles;
