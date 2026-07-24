import { useThemeStore } from "@/store/themeStore";
import { StatusBar } from "expo-status-bar";
import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface WrapperProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  bottomPadding?: boolean;
}

const SafeAreaWrapper = ({ children, style, bottomPadding }: WrapperProps) => {
  const insets = useSafeAreaInsets();
  const { mode } = useThemeStore();

  return (
    <View
      style={[
        style,
        {
          flex: 1,
          paddingTop: insets.top,
          paddingBottom: bottomPadding ? insets.bottom : 0,
        },
      ]}
    >
      <StatusBar style={mode === "light" ? "dark" : "light"} />
      {children}
    </View>
  );
};

export default SafeAreaWrapper;
