import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

export const useStyles = () => {
  const { colors } = useThemeStore();

  return StyleSheet.create({
    container: {
      flex: 1,
      marginBottom: 15,
      maxHeight: 85,
    },
    label: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.text,
      marginBottom: 8,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      paddingHorizontal: 10,
      height: 50,
    },
    icon: {
      marginRight: 10,
    },
    input: {
      flex: 1,
      fontSize: 15,
      color: colors.text,
      height: "100%",
    },
    rightIcon: {
      marginLeft: 10,
      padding: 4,
    },
    errorText: {
      color: "#ef4444",
      fontSize: 12,
      marginTop: 4,
      marginLeft: 4,
    },
  });
};

export default useStyles;
