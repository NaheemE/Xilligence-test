import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

const usersStyles = () => {
  const colors = useThemeStore((state) => state.colors);

  return StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      paddingHorizontal: 20,
    },
  });
};

export default usersStyles;
