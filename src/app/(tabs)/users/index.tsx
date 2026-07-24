import CustomInput from "@/components/CustomInput";
import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import TouchableIcon from "@/components/TouchableIcon";
import Typography from "@/components/Typography";
import UserListItem from "@/components/UserListItem";
import usersData from "@/data/users.json";
import { useThemeStore } from "@/store/themeStore";
import useUsersStyles from "@/styles/useUsersStyles";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, KeyboardAvoidingView, View } from "react-native";

const Users = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const styles = useUsersStyles();
  const { colors } = useThemeStore();
  const router = useRouter();

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return usersData;
    const query = searchQuery.toLowerCase();
    return usersData.filter(
      (user) =>
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  return (
    <SafeAreaWrapper style={styles.container}>
      <KeyboardAvoidingView behavior={"padding"} style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableIcon
            name="arrow-left"
            size={24}
            color={colors.text}
            onPress={() => router.back()}
            style={styles.backButton}
          />
          <Typography text="Users" titleSize="h3" />
          <View style={styles.headerRightPlaceholder} />
        </View>

        {/* Search and Filter Row */}
        <View style={styles.searchContainer}>
          <CustomInput
            placeholder="Search users..."
            iconName="search"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableIcon
            name="filter"
            size={22}
            color={colors.text}
            style={styles.filterButton}
          />
        </View>

        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <UserListItem
              id={item.id}
              firstName={item.firstName}
              lastName={item.lastName}
              email={item.email}
              onPress={() =>
                router.push({ pathname: "/userDetail", params: item })
              }
            />
          )}
          contentContainerStyle={styles.listContentContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Typography text="No users found" secondary titleSize="h4" />
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaWrapper>
  );
};

export default Users;
