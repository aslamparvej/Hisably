import { router } from "expo-router";
import {
  ArrowLeft,
  File,
  Calendar,
  ChartBar,
  Mail,
  Shield,
  User,
  Users,
  Settings,
  Phone,
  Lock,
  Bell,
  Globe,
  Sun,
  HelpCircle,
  AlertCircle,
  LogOutIcon
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";

import { useAuthStore } from "../../../../store/auth.store";
import { useState } from "react";

type IconVariant = "purple" | "blue" | "green" | "red";

const initials = (name?: string) =>
  (name ?? "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const fmtDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

const SectionLabel = ({ title }: { title: string }) => (
  <Text className="text-[10px] font-semibold tracking-widest text-zinc-400 uppercase px-4 pt-4 pb-2">
    {title}
  </Text>
);

const Card = ({ children }: { children: React.ReactNode }) => (
  <View className="mx-4 rounded-[14px] overflow-hidden border border-zinc-100">
    {children}
  </View>
);

const RowIcon = ({
  emoji,
  variant = "purple",
}: {
  emoji: React.ReactNode;
  variant?: IconVariant;
}) => {
  const bg: Record<IconVariant, string> = {
    purple: "bg-violet-50",
    blue: "bg-blue-50",
    green: "bg-emerald-50",
    red: "bg-red-50",
  };
  return (
    <View
      className={`w-8 h-8 rounded-[9px] items-center justify-center mr-3 ${bg[variant]}`}
    >
      <>{emoji}</>
    </View>
  );
};

const Row = ({
  emoji,
  label,
  value,
  onPress,
  danger,
  right,
  iconVariant,
}: {
  emoji: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
  right?: React.ReactNode;
  iconVariant?: IconVariant;
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={onPress ? 0.5 : 1}
    className="flex-row items-center px-3.5 py-3 bg-white border-b border-zinc-100"
  >
    <RowIcon emoji={emoji} variant={iconVariant} />
    <Text
      className={`flex-1 text-[13px] font-medium ${danger ? "text-red-500" : "text-zinc-800"}`}
    >
      {label}
    </Text>
    {value && <Text className="text-[12px] text-zinc-400 mr-1">{value}</Text>}
    {right}
    {onPress && !right && <Text className="text-zinc-300 text-base">›</Text>}
  </TouchableOpacity>
);

const MoreScreen = () => {
  const { user, logout } = useAuthStore();
  const [notifications, setNotifications] = useState(true);

    const handleLogOut = async () => {
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      console.log("Error in logout handler", error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* ── Hero ── */}
        <View className="px-4 pt-4 pb-6">
          <View className="flex-row items-center justify-between mb-6">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-full p-2 rounded-full"
              activeOpacity={0.7}
            >
              <ArrowLeft size={20} color="#FFF" />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => console.log("Work in progress.")}>
              <Text>Edit profile</Text>
            </TouchableOpacity>
          </View>

          <View className="items-center gap-2.5">
            <View className="relative">
              <View className="w-[76px] h-[76px] rounded-full bg-primary-50 border-2 border-primary-500 items-center justify-center">
                <Text className="text-primary-500 text-3xl font-bold">
                  {initials(user?.name)}
                </Text>
              </View>
              {user?.isActive && (
                <View className="absolute bottom-[-3px] right-[-3px] w-3.5 h-3.5 rounded-full bg-emerald-500 border-[2.5px] border-white" />
              )}
            </View>

            <View className="items-center">
              <Text className="text-zinc-900 text-[18px] font-bold">
                {user?.name}
              </Text>
              <Text className="text-zinc-400 text-xs mt-0.5">
                {user?.email}
              </Text>
              <View className="flex-row gap-1.5 mt-2">
                <View className="bg-violet-50 border border-violet-200 rounded-full px-2.5 py-[3px]">
                  <Text className="text-violet-700 text-[10px] font-semibold capitalize">
                    {user?.role}
                  </Text>
                </View>
                <View className="bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-[3px]">
                  <Text className="text-emerald-700 text-[10px] font-semibold">
                    ● Active
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* ── Account ── */}
        <SectionLabel title="Account" />
        <Card>
          <Row
            emoji={<User size={18} />}
            label="Full name"
            value={user?.name}
          />
          <Row emoji={<Mail size={18} />} label="Email" value={user?.email} />
          <Row emoji={<Shield size={18} />} label="Role" value={user?.role} />
          <Row
            emoji={<Calendar size={18} />}
            label="Member since"
            value={fmtDate(user?.createdAt)}
          />
        </Card>

        {/* ── Admin Tools ── */}
        {user?.role !== "executive" ? (
          <>
            <SectionLabel title="Admin tools" />
            <Card>
              <Row
                emoji={<Users size={18} />}
                label="Users"
                iconVariant="blue"
                onPress={() => router.push("/(protected)/(tabs)/users")}
              />
              <Row
                emoji={<ChartBar size={18} />}
                label="View reports"
                iconVariant="green"
                onPress={() => navigation?.navigate("Reports")}
              />
              <Row
                emoji={<Settings size={18} />}
                label="Settings"
                onPress={() => router.push("/(protected)/settings")}
              />
              <Row
                emoji={<Settings size={18} />}
                label="Store Settings"
                onPress={() => router.push("/(protected)/store/details")}
              />
            </Card>
          </>
        ) : (
          ""
        )}

        {/* ── Security ── */}
        <SectionLabel title="Security" />
        <Card>
          <Row
            emoji={<Lock size={18} />}
            label="Change password"
            onPress={() => navigation?.navigate("ChangePassword")}
          />
          <Row
            emoji={<Phone size={18} />}
            label="Two-factor auth"
            value="On"
            iconVariant="green"
            onPress={() => navigation?.navigate("TwoFactor")}
          />
        </Card>

        {/* ── Preferences ── */}
        <SectionLabel title="Preferences" />
        <Card>
          <Row
            emoji={<Bell size={18} />}
            label="Push notifications"
            // right={
            //   <Switch
            //     value={notifications}
            //     onValueChange={setNotifications}
            //     trackColor={{ false: "#e4e4e7", true: "#7c3aed" }}
            //     thumbColor="#ffffff"
            //   />
            // }
          />
          <Row
            emoji={<Globe size={18} />}
            label="Language"
            value="English"
            onPress={() => Alert.alert("Language")}
          />
          <Row
            emoji={<Sun size={18} />}
            label="Appearance"
            value="Light"
            onPress={() => Alert.alert("Appearance")}
          />
        </Card>

        {/* ── Support ── */}
        <SectionLabel title="Support" />
        <Card>
          <Row
            emoji={<HelpCircle size={18} />}
            label="Help & FAQ"
            onPress={() => Alert.alert("Help")}
          />
          <Row
            emoji={<File size={18} />}
            label="Terms & Privacy"
            onPress={() => Alert.alert("Terms")}
          />
          <Row
            emoji={<AlertCircle size={18} />}
            label="App version"
            value="v1.0.0"
          />
        </Card>

        {/* ── Logout ── */}
        <View className="mx-4 mt-4 rounded-[14px] overflow-hidden border border-red-100">
          <Row
            emoji={<LogOutIcon size={18} />}
            label="Log out"
            danger
            iconVariant="red"
            onPress={() =>
              Alert.alert("Log out", "Are you sure?", [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Log out",
                  style: "destructive",
                  onPress: () => handleLogOut(),
                },
              ])
            }
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MoreScreen;
