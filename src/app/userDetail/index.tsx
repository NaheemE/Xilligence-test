import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import TouchableIcon from "@/components/TouchableIcon";
import Typography from "@/components/Typography";
import { useThemeStore } from "@/store/themeStore";
import { UserType } from "@/types/user";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import useStyles from "./useStyles";
import { userData } from "./userData";

const UserDetail = () => {
  const params = useLocalSearchParams<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    supportUrl?: string;
  }>();
  const router = useRouter();
  const styles = useStyles();
  const colors = useThemeStore((state) => state.colors);

  const user: UserType = {
    ...params,
    id: Number(params.id),
  };

  return (
    <SafeAreaWrapper style={styles.container}>
      <View style={styles.topSection}>
        <TouchableIcon
          onPress={() => router.back()}
          style={styles.backButton}
          name="arrow-left"
          size={24}
          color="#1F2937"
        />
        <TouchableIcon name="more-vertical" size={24} color="#1F2937" />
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
                  <TouchableIcon
                    name={item.iconName}
                    size={18}
                    color={colors.text}
                  />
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
