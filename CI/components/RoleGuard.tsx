import { ReactNode } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { useRole } from "../providers/RoleProvider";
import { useRouter } from "expo-router";

type Props = {
  allow: Array<"student" | "teacher" | "dean" | "admin" | "developer">;
  children: ReactNode;
};

export function RoleGuard({ allow, children }: Props) {
  const { roles, loading } = useRole();
  const router = useRouter();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  const hasAccess = roles.some((r) => allow.includes(r as any));

  if (!hasAccess) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Нет доступа</Text>
      </View>
    );
    // или router.replace("/no-access")
  }

  return <>{children}</>;
}
