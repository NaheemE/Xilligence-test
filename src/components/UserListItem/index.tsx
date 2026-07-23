import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { TouchableOpacity, View } from "react-native";
import Typography from "../Typography";
import useStyles from "./useStyles";

export interface UserListItemProps {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  onPress?: () => void;
}

const UserListItem = ({
  firstName,
  lastName,
  email,
  onPress,
}: UserListItemProps) => {
  const styles = useStyles();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image source={{ uri: "" }} style={styles.avatar} contentFit="cover" />

      <View style={styles.infoContainer}>
        <Typography text={`${firstName} ${lastName}`} titleSize="h4" />
        <Typography text={email} titleSize="h5" secondary />
      </View>
      <Feather name="chevron-right" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );
};

export default UserListItem;
