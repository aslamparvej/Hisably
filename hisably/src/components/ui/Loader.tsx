import { View, Text, ActivityIndicator, Modal, Image } from "react-native";

type AppLoaderProps = {
  visible?: boolean;
  message?: string;
  overlay?: boolean;
};

export default function Loader({
  visible = true,
  message = "Please wait...",
  overlay = false,
}: AppLoaderProps) {
  if (!visible) return null;

  const content = (
    <View className="flex-1 items-center justify-center bg-white">
      <View className="items-center shadow-sm">
        {/* Logo */}
        <View className="w-32 h-32 rounded-2xl items-center justify-center mb-5">
          <Image source={"@/assets/images/logo.png"} className="h-full w-full" />
        </View>

        {/* Loader */}
        <ActivityIndicator size="large" color="#3B82F6" />

        <Text className="text-gray-900 font-bold text-base mt-4">Hisably</Text>

        <Text className="text-gray-800 text-xs mt-2">{message}</Text>
      </View>
    </View>
  );

  if (overlay) {
    return (
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        statusBarTranslucent
      >
        <View className="flex-1 bg-black/30">{content}</View>
      </Modal>
    );
  }

  return content;
}
