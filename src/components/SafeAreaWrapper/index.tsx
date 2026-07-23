import { useThemeStore } from "@/store/themeStore";
import { ReactNode } from "react";
import {
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface WrapperProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

const SafeAreaWrapper = ({ children, style }: WrapperProps) => {
  const insets = useSafeAreaInsets();
  const { toggle } = useThemeStore();

  return (
    <View style={[style, { flex: 1, paddingTop: insets.top }]}>
      <TouchableOpacity
        onPress={toggle}
        style={{
          borderRadius: 8,
          borderWidth: 1,
          position: "absolute",
          top: 50,
          borderColor: "plum",
        }}
      >
        <Text>Switch mode</Text>
      </TouchableOpacity>
      {children}
    </View>
  );
};

export default SafeAreaWrapper;
