import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

const useStyles = () => {
  const colors = useThemeStore((state) => state.colors);

  return StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      alignItems: "center",
      justifyContent: "center",
    },
  });
};

export default useStyles;
