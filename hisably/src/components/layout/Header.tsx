import React from "react";
import { ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";

interface AppHeaderprops {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  showSearch?: boolean;
  rightElement?: React.ReactNode;
  onBack?: () => void;
}

const AppHeader: React.FC<AppHeaderprops> = ({
  title,
  subtitle,
  showBack,
  rightElement,
  onBack,
}) => {
  const router = useRouter();

  return (
    <View
      className="px-5 pb-4 pt-2 flex-row items-center justify-between bg-white border-b border-gray-100"
    >
      <View className="flex-row items-center gap-3 flex-1">
        {showBack && (
          <TouchableOpacity
            onPress={onBack || (() => router.back())}
            className="w-10 h-10 rounded-full bg-gray-50 items-center justify-center"
            activeOpacity={0.7}
          >
            <ArrowLeft size={21} color="#111827" />
          </TouchableOpacity>
        )}

        <View className="flex-1">
          <Text className="text-xl font-extrabold text-gray-900" numberOfLines={1}>
            {title}
          </Text>
          {subtitle && (
            <Text className="mt-0.5 text-xs text-gray-500">{subtitle}</Text>
          )}
        </View>
      </View>

      <View className="flex-row items-center gap-2">
        {rightElement}
      </View>
    </View>
  );
};

export default AppHeader;