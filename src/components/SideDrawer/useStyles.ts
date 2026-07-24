import { useThemeStore } from "@/store/themeStore";
import { Dimensions, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");
const DRAWER_WIDTH = width * 0.78;

const useStyles = () => {
  const { colors, mode } = useThemeStore();
  const insets = useSafeAreaInsets();

  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      flexDirection: "row",
    },
    drawerContainer: {
      width: DRAWER_WIDTH,
      height: "100%",
      backgroundColor: colors.background,
      paddingTop: insets.top,
      paddingBottom: insets.bottom + 20,
      paddingHorizontal: 20,
      justifyContent: "space-between",
    },
    closeButton: {
      padding: 5,
      alignSelf: "flex-end",
    },
    menuItem: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 14,
      paddingHorizontal: 12,
      borderRadius: 12,
      marginVertical: 8,
      backgroundColor: colors.card,
    },
    menuItemLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    menuItemText: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.text,
    },
    logoutItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingVertical: 14,
      paddingHorizontal: 12,
      borderRadius: 12,
      backgroundColor: mode === "dark" ? "#2C1212" : "#FEF2F2",
    },
    logoutText: {
      fontSize: 15,
      fontWeight: "600",
      color: "#EF4444",
    },
  });
};

export default useStyles;
