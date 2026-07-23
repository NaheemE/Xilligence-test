import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

const favouritesStyles = () => {
  const colors = useThemeStore((state) => state.colors);

  return StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      paddingHorizontal: 20,
    },
  });
};

export default favouritesStyles;
