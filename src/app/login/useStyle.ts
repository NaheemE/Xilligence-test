import { useThemeStore } from "@/store/themeStore";
import { StyleSheet } from "react-native";

const useStyles = () => {
  const colors = useThemeStore((state) => state.colors);

  return StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 20,
    },
    img: {
      height: 100,
      width: 100,
    },
    formWrapper: {
      width: "100%",
      marginTop: 40,
    },
    optionsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 32,
    },
    checkboxContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },
    checkboxChecked: {
      backgroundColor: colors.primary,
    },
    checkboxText: {
      marginLeft: 8,
      fontSize: 14,
      color: colors.text,
    },
    forgotText: {
      fontSize: 14,
      color: colors.primary,
      fontWeight: "500",
    },
    loginBtn: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: "center",
      justifyContent: "center",
    },
    loginBtnText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "600",
    },
    dividerContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 32,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: colors.border,
    },
    dividerText: {
      marginHorizontal: 16,
      fontSize: 14,
      color: colors.text,
      opacity: 0.6,
    },
    socialButtonsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
    },
    socialBtn: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      paddingVertical: 14,
      marginHorizontal: 6,
    },
    socialBtnText: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.text,
      marginLeft: 10,
    },
    footerContainer: {
      flexDirection: "row",
      justifyContent: "center",
      marginTop: 40,
      marginBottom: 20,
    },
    footerText: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.8,
    },
    signUpText: {
      fontSize: 14,
      fontWeight: "600",
      color: colors.primary,
      marginLeft: 6,
    },
    socialLogo: {
      height: 20,
      width: 20,
    },
  });
};

export default useStyles;
