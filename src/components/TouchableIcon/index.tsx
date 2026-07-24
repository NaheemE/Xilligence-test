import { Feather } from "@expo/vector-icons";
import { StyleProp, TouchableOpacity, ViewStyle } from "react-native";

interface TouchableIconProps {
  size: number;
  name: string;
  color: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

const TouchableIcon = ({
  name,
  size,
  disabled = false,
  style,
  onPress,
  color,
}: TouchableIconProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      disabled={disabled}
      style={style}
    >
      <Feather name={name as any} size={size} color={color} />
    </TouchableOpacity>
  );
};

export default TouchableIcon;
