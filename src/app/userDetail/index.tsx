import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import Typography from "@/components/Typography";
import { useThemeStore } from "@/store/themeStore";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import useStyles from "./useStyles";
import { userData } from "./userData";

const UserDetail = () => {
  const user = useLocalSearchParams();
  const router = useRouter();
  const styles = useStyles();
  const colors = useThemeStore((state) => state.colors);

  return (
    <SafeAreaWrapper style={styles.container}>
      <View style={styles.topSection}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Feather name="arrow-left" size={24} color="#1F2937" />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7}>
          <Feather name="more-vertical" size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      <View style={styles.cardContainer}>
        <Image source={{ uri: "" }} style={styles.avatar} contentFit="cover" />
        <View style={styles.contentWrapper}>
          <Typography
            text={`${user.firstName} ${user.lastName}`}
            titleSize="h1"
          />
          <Text style={styles.linktText}>{user.email}</Text>
          <View style={styles.infoCard}>
            <Typography text="User Information" titleSize="h4" />
            <View style={styles.infoList}>
              {userData(user).map((item, index) => (
                <View key={index} style={styles.infoRow}>
                  <Feather name={item.iconName} size={18} color={colors.text} />
                  <View style={styles.rowContent}>
                    <Text style={styles.rowLabel}>{item.label}</Text>
                    {item.isLink ? (
                      <Text style={styles.linktText}>{item.value}</Text>
                    ) : (
                      <Typography text={item.value} titleSize="h4" />
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
    </SafeAreaWrapper>
  );
};

export default UserDetail;
