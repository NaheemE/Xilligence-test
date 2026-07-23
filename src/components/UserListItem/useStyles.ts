import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

export const useStyles = () => {
  const { colors } = useThemeStore();

  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 12,
      borderBottomWidth: 0.4,
      borderBottomColor: colors.border,
    },
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: "#E5E7EB",
      marginRight: 12,
    },
    infoContainer: {
      flex: 1,
      justifyContent: "center",
    },
  });
};

export default useStyles;
