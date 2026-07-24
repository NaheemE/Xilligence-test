import { useThemeStore } from "@/store/themeStore";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "expo-router";
import {
  Modal,
  Pressable,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import TouchableIcon from "../TouchableIcon";
import Typography from "../Typography";
import useStyles from "./useStyles";

interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideDrawer = ({ isOpen, onClose }: SideDrawerProps) => {
  const styles = useStyles();
  const { mode, toggle, colors } = useThemeStore();
  const { logout } = useUserStore();
  const router = useRouter();

  const handleLogout = () => {
    onClose();
    logout();
    router.replace("/login");
  };

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.drawerContainer}>
          <View>
            <TouchableIcon
              name="x"
              size={24}
              color={colors.text}
              onPress={onClose}
              style={styles.closeButton}
            />

            <Typography text="Preferences" secondary titleSize="h4" />
            <View style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <TouchableIcon
                  name={mode === "dark" ? "moon" : "sun"}
                  size={20}
                  color={colors.primary}
                />
                <Text style={styles.menuItemText}>Dark Mode</Text>
              </View>
              <Switch
                value={mode === "dark"}
                onValueChange={toggle}
                trackColor={{ false: "#D1D5DB", true: colors.primary }}
                thumbColor={colors.text}
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.logoutItem}
            activeOpacity={0.7}
            onPress={handleLogout}
          >
            <TouchableIcon name="log-out" size={20} color="#EF4444" />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );
};

export default SideDrawer;
