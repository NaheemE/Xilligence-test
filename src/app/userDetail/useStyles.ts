import { useThemeStore } from "@/store/themeStore";
import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

const useStyles = () => {
  const colors = useThemeStore((state) => state.colors);

  return StyleSheet.create({
    container: {
      backgroundColor: "#EAE4F8",
    },
    topSection: {
      flex: 1,
      paddingHorizontal: 20,
      paddingTop: 8,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    backButton: {
      padding: 4,
      width: 40,
      height: 40,
      justifyContent: "center",
    },
    cardContainer: {
      flex: 4,
      backgroundColor: colors.background,
      borderTopLeftRadius: width * 0.6,
      borderTopRightRadius: width * 0.6,
      transform: [{ scaleX: 1.4 }],
      alignItems: "center",
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      borderWidth: 4,
      borderColor: "#FFFFFF",
      transform: [{ scaleX: 1 / 1.4 }],
      position: "absolute",
      top: "-8%",
      backgroundColor: "#E5E7EB",
    },
    contentWrapper: {
      transform: [{ scaleX: 1 / 1.4 }],
      width: width,
      paddingHorizontal: 20,
      alignItems: "center",
      marginTop: "15%",
    },
    linktText: {
      fontSize: 15,
      fontWeight: "500",
      color: colors.primary,
      marginBottom: 30,
      marginTop: 5,
    },
    infoCard: {
      width: "100%",
      backgroundColor: colors.background,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: colors.border + "35",
      padding: 20,
    },
    infoList: {
      marginTop: 20,
      gap: 20,
    },
    infoRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 14,
    },
    rowContent: {
      flex: 1,
      gap: 4,
    },
    rowLabel: {
      fontSize: 13,
      fontWeight: "500",
      color: "#9CA3AF",
    },
  });
};

export default useStyles;
