import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

const useDashboardStyles = () => {
  const colors = useThemeStore((state) => state.colors);

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: 20,
      paddingTop: 16,
    },
    headerContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 24,
    },
    headerRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
    },
    bellContainer: {
      position: "relative",
      padding: 4,
    },
    notificationDot: {
      position: "absolute",
      right: "20%",
      top: "10%",
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: "#EF4444",
      zIndex: 1,
    },
    profileImage: {
      width: 40,
      height: 40,
      borderRadius: 20,
    },
    cardWrapper: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
    },
    viewWrapper: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 10,
    },
    viewText: {
      color: colors.primary,
      fontWeight: "500",
    },
  });
};

export default useDashboardStyles;
