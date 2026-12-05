
import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Crown,
  CheckCircle2,
  CalendarDays,
  CreditCard,
  ChevronRight,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  CircleHelp,
  ExternalLink,
} from "lucide-react-native";

type Props = {
  onBack?: () => void;
  onUpgrade?: () => void;
  onManageSubscription?: () => void;
  onRestorePurchase?: () => void;
  onHelp?: () => void;
};

const MySubscriptionScreen: React.FC<Props> = ({
  onBack,
  onUpgrade,
  onManageSubscription,
  onRestorePurchase,
  onHelp,
}) => {
  // Demo data: replace with your subscription API response.
  const subscription = {
    planName: "Hisably Pro",
    billingCycle: "Monthly",
    price: 299,
    currency: "₹",
    status: "Active",
    startDate: "29 October 2026",
    nextBillingDate: "29 December 2026",
    autoRenew: true,
    paymentMethod: "Google Play",
  };

  const benefits = [
    "Unlimited product management",
    "Advanced sales reports",
    "Customer management",
    "Inventory management",
    "Business performance analytics",
    "Priority support",
  ];

  const isActive = subscription.status === "Active";

  return (
    <SafeAreaView className="flex-1 bg-[#F7FBF8]">
      {/* Header */}
      <View className="px-5 py-4 flex-row items-center justify-between">
        <Pressable
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-white border border-gray-100 items-center justify-center"
        >
          <ArrowLeft size={21} color="#111827" />
        </Pressable>

        <Text className="text-lg font-bold text-gray-900">
          My Subscription
        </Text>

        <Pressable
          onPress={onHelp}
          className="w-10 h-10 rounded-full bg-white border border-gray-100 items-center justify-center"
        >
          <CircleHelp size={20} color="#6B7280" />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 35 }}
      >
        {/* Plan Card */}
        <View className="bg-[#047857] rounded-3xl p-5 mt-3 overflow-hidden">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-white/15 items-center justify-center">
                <Crown size={23} color="#FFFFFF" />
              </View>

              <View className="ml-3">
                <Text className="text-white/70 text-xs">
                  YOUR CURRENT PLAN
                </Text>
                <Text className="text-white text-lg font-extrabold">
                  {subscription.planName}
                </Text>
              </View>
            </View>

            <View className="bg-white/15 rounded-full px-3 py-1.5 flex-row items-center">
              <View className="w-2 h-2 rounded-full bg-green-300 mr-2" />
              <Text className="text-white text-xs font-bold">
                {subscription.status}
              </Text>
            </View>
          </View>

          <View className="mt-7">
            <View className="flex-row items-end">
              <Text className="text-white text-4xl font-extrabold">
                {subscription.currency}{subscription.price}
              </Text>
              <Text className="text-white/70 text-sm mb-1.5 ml-1">
                / {subscription.billingCycle.toLowerCase()}
              </Text>
            </View>

            <Text className="text-white/70 text-xs mt-2">
              Your business, managed smarter with Hisably Pro.
            </Text>
          </View>

          <View className="border-t border-white/20 mt-6 pt-4 flex-row justify-between items-center">
            <View>
              <Text className="text-white/60 text-xs">
                Next billing date
              </Text>
              <Text className="text-white font-bold mt-1">
                {subscription.nextBillingDate}
              </Text>
            </View>

            <Sparkles size={32} color="#A7F3D0" />
          </View>
        </View>

        {/* Renewal Details */}
        <View className="bg-white rounded-2xl p-5 mt-5 border border-gray-100">
          <Text className="text-gray-900 font-bold text-base mb-4">
            Subscription Details
          </Text>

          <View className="flex-row items-center mb-5">
            <View className="w-10 h-10 bg-[#E5F8EF] rounded-xl items-center justify-center">
              <CalendarDays size={19} color="#059669" />
            </View>

            <View className="ml-3 flex-1">
              <Text className="text-gray-400 text-xs">
                Subscription started
              </Text>
              <Text className="text-gray-900 font-semibold mt-1">
                {subscription.startDate}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center mb-5">
            <View className="w-10 h-10 bg-[#E5F8EF] rounded-xl items-center justify-center">
              <RefreshCw size={19} color="#059669" />
            </View>

            <View className="ml-3 flex-1">
              <Text className="text-gray-400 text-xs">
                Auto-renewal
              </Text>
              <Text className="text-gray-900 font-semibold mt-1">
                {subscription.autoRenew ? "Enabled" : "Disabled"}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-[#E5F8EF] rounded-xl items-center justify-center">
              <CreditCard size={19} color="#059669" />
            </View>

            <View className="ml-3 flex-1">
              <Text className="text-gray-400 text-xs">
                Payment provider
              </Text>
              <Text className="text-gray-900 font-semibold mt-1">
                {subscription.paymentMethod}
              </Text>
            </View>
          </View>
        </View>

        {/* Benefits */}
        <View className="bg-white rounded-2xl p-5 mt-5 border border-gray-100">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-gray-900 font-bold text-base">
              Your Pro Benefits
            </Text>

            <View className="bg-[#E5F8EF] px-2.5 py-1 rounded-full">
              <Text className="text-[#047857] text-xs font-bold">
                Included
              </Text>
            </View>
          </View>

          {benefits.map((benefit, index) => (
            <View key={index} className="flex-row items-center mb-4 last:mb-0">
              <CheckCircle2 size={18} color="#059669" />
              <Text className="text-gray-600 text-sm ml-3 flex-1">
                {benefit}
              </Text>
            </View>
          ))}
        </View>

        {/* Upgrade Plan */}
        <Pressable
          onPress={onUpgrade}
          className="bg-[#059669] rounded-2xl p-4 mt-5 flex-row items-center justify-between"
        >
          <View className="flex-row items-center flex-1">
            <Crown size={22} color="#FFFFFF" />
            <View className="ml-3 flex-1">
              <Text className="text-white font-bold">
                Explore Other Plans
              </Text>
              <Text className="text-white/70 text-xs mt-1">
                Find the right plan for your business
              </Text>
            </View>
          </View>
          <ChevronRight size={21} color="#FFFFFF" />
        </Pressable>

        {/* Manage Subscription */}
        <Pressable
          onPress={onManageSubscription}
          className="bg-white border border-gray-200 rounded-2xl p-4 mt-3 flex-row items-center justify-between"
        >
          <View className="flex-row items-center flex-1">
            <ShieldCheck size={21} color="#059669" />
            <View className="ml-3 flex-1">
              <Text className="text-gray-900 font-bold">
                Manage Subscription
              </Text>
              <Text className="text-gray-400 text-xs mt-1">
                View or cancel through Google Play
              </Text>
            </View>
          </View>
          <ExternalLink size={18} color="#9CA3AF" />
        </Pressable>

        {/* Restore */}
        <Pressable
          onPress={onRestorePurchase}
          className="flex-row items-center justify-center py-5"
        >
          <RefreshCw size={16} color="#059669" />
          <Text className="text-[#059669] font-semibold text-sm ml-2">
            Restore Purchases
          </Text>
        </Pressable>

        {/* Footer */}
        <View className="items-center mt-2">
          <Text className="text-gray-400 text-xs text-center">
            Subscription payments are securely managed by Google Play.
          </Text>
          <Text className="text-gray-300 text-xs mt-2">
            Hisably v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MySubscriptionScreen;