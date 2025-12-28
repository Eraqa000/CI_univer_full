import { Redirect } from "expo-router";
import { ActivityIndicator } from "react-native";
import { useAuth } from "../providers/AuthProvider";
import { useRole } from "../providers/RoleProvider";

export default function Home() {
  const { token, loading: authLoading } = useAuth();
  const { loading: roleLoading } = useRole();

  if (authLoading || roleLoading) {
    return <ActivityIndicator />;
  }

  if (!token) {
    return <Redirect href="/login" />;
  }

  return <Redirect href="/(tabs)/news" />;
}
