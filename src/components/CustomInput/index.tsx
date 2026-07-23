import { useThemeStore } from "@/store/themeStore";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import {
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import useStyles from "./useStyles";

interface CustomInputProps extends TextInputProps {
  label?: string;
  iconName?: keyof typeof Feather.glyphMap;
  isPassword?: boolean;
  error?: string;
  touched?: boolean;
}

const CustomInput = ({
  label,
  iconName,
  isPassword = false,
  error,
  touched,
  ...props
}: CustomInputProps) => {
  const styles = useStyles();
  const { colors } = useThemeStore();
  const [isSecure, setIsSecure] = useState(isPassword);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View
        style={[
          styles.inputContainer,
          touched && error ? { borderColor: "#ef4444" } : {},
        ]}
      >
        {iconName && (
          <Feather
            name={iconName}
            size={20}
            color={colors.border}
            style={styles.icon}
          />
        )}

        <TextInput
          style={styles.input}
          placeholderTextColor={colors.border}
          secureTextEntry={isSecure}
          {...props}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setIsSecure(!isSecure)}
            style={styles.rightIcon}
          >
            <Feather
              name={isSecure ? "eye-off" : "eye"}
              size={20}
              color={colors.border}
            />
          </TouchableOpacity>
        )}
      </View>

      {touched && error && (
        <Text
          style={{
            color: "#ef4444",
            fontSize: 12,
            marginTop: 4,
            marginLeft: 4,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

export default CustomInput;
