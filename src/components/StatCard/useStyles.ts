import { StyleSheet } from "react-native";

export const useStyles = () => {
  return StyleSheet.create({
    card: {
      width: "48%",
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 0.5,
    },
    iconWrapper: {
      width: 40,
      height: 40,
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 12,
    },
    changeContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    changeText: {
      fontSize: 11,
      fontWeight: "600",
      color: "#10B981",
    },
    changeSubtitle: {
      fontSize: 11,
      marginLeft: 4,
    },
  });
};

export default useStyles;
