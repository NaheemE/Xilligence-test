import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface WrapperProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

const SafeAreaWrapper = ({ children, style }: WrapperProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[style, { flex: 1, paddingTop: insets.top }]}>{children}</View>
  );
};

export default SafeAreaWrapper;
