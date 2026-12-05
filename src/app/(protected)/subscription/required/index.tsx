
import React from "react";
import { View, Text, Pressable } from "react-native";
import {
  LockKeyhole,
  Crown,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

type Props = {
  featureName?: string;
  description?: string;
  onSubscribe?: () => void;
  onBack?: () => void;
};

const SubscriptionRequired: React.FC<Props> = ({
  featureName = "Premium Feature",
  description = "Upgrade your plan to unlock this feature and get more from Hisably.",
  onSubscribe,
  onBack,
}) => {
  const benefits = [
    "Access all premium features",
    "Manage your business efficiently",
    "Advanced reports and analytics",
    "Priority customer support",
  ];

  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-[#F7FBF8]">
      <View className="flex-1 px-6 justify-center">
        {/* Illustration */}
        <View className="items-center mb-8">
          <View className="w-28 h-28 rounded-full bg-[#E5F8EF] items-center justify-center">
            <View className="w-20 h-20 rounded-2xl bg-white items-center justify-center shadow-sm">
              <Crown size={38} color="#059669" strokeWidth={1.8} />
            </View>

            <View className="absolute right-0 top-0 bg-[#059669] p-2 rounded-full">
              <LockKeyhole size={16} color="#FFFFFF" />
            </View>
          </View>
        </View>

        {/* Heading */}
        <View className="items-center mb-8">
          <View className="flex-row items-center bg-[#E5F8EF] px-3 py-1.5 rounded-full mb-4">
            <Sparkles size={14} color="#059669" />
            <Text className="text-[#047857] text-xs font-bold ml-1.5">
              PREMIUM ACCESS
            </Text>
          </View>

          <Text className="text-2xl font-extrabold text-gray-900 text-center">
            Unlock {featureName}
          </Text>

          <Text className="text-gray-500 text-center mt-3 leading-6 px-3">
            {description}
          </Text>
        </View>

        {/* Benefits */}
        <View className="bg-white rounded-2xl p-5 border border-gray-100 mb-8">
          <Text className="text-gray-900 font-bold text-base mb-4">
            What you'll get
          </Text>

          {benefits.map((benefit, index) => (
            <View key={index} className="flex-row items-center mb-4 last:mb-0">
              <CheckCircle2 size={19} color="#059669" />
              <Text className="text-gray-600 text-sm ml-3 flex-1">
                {benefit}
              </Text>
            </View>
          ))}
        </View>

        {/* Subscribe Button */}
        <Pressable
           onPress={() => router.push("/(protected)/subscription/plans")}
          className="bg-[#059669] rounded-2xl py-4 flex-row items-center justify-center active:bg-[#047857]"
        >
          <Crown size={19} color="#FFFFFF" />
          <Text className="text-white font-bold text-base ml-2">
            View Subscription Plans
          </Text>
          <ArrowRight size={18} color="#FFFFFF" className="ml-2" />
        </Pressable>

        {/* Back Button */}
        <Pressable onPress={onBack} className="py-4 items-center">
          <Text className="text-gray-500 font-semibold">
            Maybe Later
          </Text>
        </Pressable>

        <Text className="text-gray-400 text-xs text-center mt-2">
          Powered by Hisably
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SubscriptionRequired;