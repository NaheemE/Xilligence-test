import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

const useUsersStyles = () => {
  const colors = useThemeStore((state) => state.colors);

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: 20,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      height: 48,
      marginTop: 4,
    },
    backButton: {
      padding: 4,
    },
    headerRightPlaceholder: {
      width: 32,
    },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 12,
      marginBottom: 0,
      gap: 12,
    },
    filterButton: {
      padding: 4,
      marginBottom: 16,
      justifyContent: "center",
      alignItems: "center",
    },
    listContentContainer: {
      paddingBottom: 24,
    },
    emptyContainer: {
      paddingVertical: 40,
      alignItems: "center",
    },
    emptyText: {
      fontSize: 16,
      fontWeight: "500",
      color: colors.border,
    },
  });
};

export default useUsersStyles;
