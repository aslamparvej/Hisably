import { ChevronRight } from "lucide-react-native";
import { Pressable, View, Text } from "react-native";

type SettingItemProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  onPress?: () => void;
  danger?: boolean;
};
export const SettingItem = ({
  icon,
  title,
  description,
  onPress,
  danger = false,
}: SettingItemProps) => {
  return (
    <Pressable onPress={onPress} className="flex-row items-center py-4">
      <View
        className={`w-11 h-11 rounded-xl items-center justify-center ${
          danger ? "bg-red-50" : "bg-primary-100"
        }`}
      >
        {icon}
      </View>

      <View className="flex-1 ml-3">
        <Text
          className={`font-semibold text-sm ${
            danger ? "text-red-600" : "text-gray-900"
          }`}
        >
          {title}
        </Text>
        <Text className="text-gray-400 text-xs mt-1">{description}</Text>
      </View>

      <ChevronRight size={19} color="#9CA3AF" />
    </Pressable>
  );
};