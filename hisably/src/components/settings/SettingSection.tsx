import { View, Text } from "react-native";

type SectionProps = {
  title: string;
  children: React.ReactNode;
};
export const SettingSection = ({ title, children }: SectionProps) => (
  <View className="bg-white rounded-2xl border border-gray-100 px-4 mb-5">
    <Text className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-4 mb-1">
      {title}
    </Text>
    {children}
  </View>
);
