import CustomInput from "@/components/CustomInput";
import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import SideDrawer from "@/components/SideDrawer";
import StatCard from "@/components/StatCard";
import Typography from "@/components/Typography";
import UserListItem from "@/components/UserListItem";
import { statCardsData } from "@/data/statCardsData";
import usersData from "@/data/users.json";
import { useThemeStore } from "@/store/themeStore";
import { useUserStore } from "@/store/userStore";
import useDashboardStyles from "@/styles/useDashboardStyles";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const Dashboard = () => {
  const styles = useDashboardStyles();
  const { user } = useUserStore();
  const { colors } = useThemeStore();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const filteredUsers = usersData.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const email = user.email.toLowerCase();
    const query = searchQuery.toLowerCase();
    return fullName.includes(query) || email.includes(query);
  });

  return (
    <SafeAreaWrapper style={styles.container}>
      {/* Side Drawer Component */}
      <SideDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => setIsDrawerOpen(true)}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Feather name="menu" size={28} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.bellContainer}>
              <View style={styles.notificationDot} />
              <Feather name="bell" size={24} color={colors.text} />
            </TouchableOpacity>
            <Image
              source={{ uri: user?.profileImage }}
              style={styles.profileImage}
              contentFit="cover"
            />
          </View>
        </View>
        <Typography text="Hello," titleSize="h3" />
        <Typography text={user ? `${user?.name} 👋` : ""} titleSize="h1" />
        <View style={{ marginTop: 20 }}>
          <CustomInput
            placeholder="Search users..."
            iconName="search"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <View style={styles.cardWrapper}>
          {statCardsData.map((stat) => (
            <StatCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              iconName={stat.iconName}
              color={stat.color}
              bgColor={stat.bgColor}
            />
          ))}
        </View>
        <View style={styles.viewWrapper}>
          <Typography text="Recent Users" titleSize="h3" />
          <Text
            onPress={() => router.push("/(tabs)/users")}
            style={styles.viewText}
          >
            View All
          </Text>
        </View>
        <View style={{ marginTop: 10 }}>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <UserListItem
                key={user.id}
                firstName={user.firstName}
                lastName={user.lastName}
                email={user.email}
                onPress={() =>
                  router.push({ pathname: "/userDetail", params: user })
                }
              />
            ))
          ) : (
            <View style={{ alignItems: "center" }}>
              <Typography text="No Users Found" titleSize="h5" secondary />
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default Dashboard;
