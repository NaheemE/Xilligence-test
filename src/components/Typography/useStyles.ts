import { StyleSheet } from "react-native";

const useStyles = (titleSize?: "h1" | "h2" | "h3") => {
  const fontSize = () => {
    switch (titleSize) {
      case "h1":
        return 22;
      case "h2":
        return 20;
      case "h3":
        return 18;
      default:
        return 18;
    }
  };

  return StyleSheet.create({
    textStyle: {
      fontWeight: "bold",
      fontSize: fontSize(),
    },
  });
};

export default useStyles;
