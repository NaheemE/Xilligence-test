import { useUserStore } from "@/store/userStore";
import { Redirect } from "expo-router";

export default function Index() {
  const { token } = useUserStore();
  const isLoggedIn = !!token;

  return <Redirect href={isLoggedIn ? "/(tabs)/dashboard" : "/login"} />;
}
