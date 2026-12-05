
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  SafeAreaView,
} from "react-native";
import {
  ArrowLeft,
  Check,
  Crown,
  Zap,
  ShieldCheck,
  Sparkles,
  Clock,
  Headphones,
  BarChart3,
  Package,
  Users,
  Cloud,
} from "lucide-react-native";

type PlanId = "free" | "monthly" | "yearly";

type Plan = {
  id: PlanId;
  name: string;
  price: string;
  period: string;
  description: string;
  badge?: string;
  features: string[];
};

type Props = {
  currentPlan?: PlanId;
  onBack?: () => void;
  onSubscribe?: (planId: PlanId) => void;
};

const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Get started with essential tools.",
    features: [
      "Up to 50 products",
      "Up to 30 sales per month",
      "Basic inventory management",
      "Basic customer management",
      "Basic sales overview",
    ],
  },
  {
    id: "monthly",
    name: "Pro Monthly",
    price: "₹299",
    period: "/ month",
    description: "Everything you need to grow your business.",
    features: [
      "Unlimited products",
      "Unlimited sales",
      "Advanced inventory management",
      "Customer management",
      "Detailed sales reports",
      "Expense tracking",
      "Invoice generation",
      "Priority support",
    ],
  },
  {
    id: "yearly",
    name: "Pro Yearly",
    price: "₹2,499",
    period: "/ year",
    description: "The best value for growing businesses.",
    badge: "BEST VALUE",
    features: [
      "Everything in Pro Monthly",
      "Unlimited products and sales",
      "Advanced business analytics",
      "Inventory and stock alerts",
      "Expense and profit reports",
      "Priority customer support",
      "Save ₹1,089 per year",
    ],
  },
];

const SubscriptionPlansScreen: React.FC<Props> = ({
  currentPlan = "free",
  onBack,
  onSubscribe,
}) => {
  const [selectedPlan, setSelectedPlan] =
    useState<PlanId>("yearly");

  const selected = PLANS.find(
    (plan) => plan.id === selectedPlan
  )!;

  const isCurrentPlan = selectedPlan === currentPlan;

  return (
    <SafeAreaView className="flex-1 bg-[#F7FBF8]">
      {/* Header */}
      <View className="flex-row items-center px-5 py-3">
        <Pressable
          onPress={onBack}
          className="w-10 h-10 bg-white rounded-full items-center justify-center border border-gray-100"
        >
          <ArrowLeft size={21} color="#111827" />
        </Pressable>

        <Text className="text-lg font-bold text-gray-900 ml-4">
          Subscription Plans
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {/* Hero */}
        <View className="px-5 pt-5 pb-6 items-center">
          <View className="w-16 h-16 rounded-2xl bg-[#E5F8EF] items-center justify-center mb-4">
            <Crown size={32} color="#059669" />
          </View>

          <View className="flex-row items-center bg-[#E5F8EF] px-3 py-1.5 rounded-full mb-3">
            <Sparkles size={13} color="#059669" />
            <Text className="text-[#047857] text-xs font-bold ml-1.5">
              HISABLY PREMIUM
            </Text>
          </View>

          <Text className="text-2xl font-extrabold text-gray-900 text-center">
            Grow your business{"\n"}with Hisably
          </Text>

          <Text className="text-gray-500 text-sm text-center mt-3 leading-6 px-5">
            Choose the right plan and unlock powerful tools
            to manage your business smarter.
          </Text>
        </View>

        {/* Plan Selection */}
        <View className="px-5">
          {PLANS.map((plan) => {
            const active = selectedPlan === plan.id;
            const current = currentPlan === plan.id;

            return (
              <Pressable
                key={plan.id}
                onPress={() => setSelectedPlan(plan.id)}
                className={`bg-white rounded-2xl p-5 mb-4 border-2 ${
                  active
                    ? "border-[#059669]"
                    : "border-gray-100"
                }`}
              >
                {/* Badge */}
                {plan.badge && (
                  <View className="absolute right-4 -top-3 bg-[#059669] px-3 py-1 rounded-full">
                    <Text className="text-white text-[10px] font-extrabold">
                      {plan.badge}
                    </Text>
                  </View>
                )}

                {/* Plan Header */}
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <View
                      className={`w-10 h-10 rounded-xl items-center justify-center ${
                        active ? "bg-[#E5F8EF]" : "bg-gray-100"
                      }`}
                    >
                      {plan.id === "free" ? (
                        <Zap size={20} color="#6B7280" />
                      ) : (
                        <Crown
                          size={20}
                          color={active ? "#059669" : "#6B7280"}
                        />
                      )}
                    </View>

                    <View className="ml-3">
                      <Text className="text-base font-bold text-gray-900">
                        {plan.name}
                      </Text>
                      {current && (
                        <Text className="text-[#059669] text-xs font-semibold mt-0.5">
                          Current plan
                        </Text>
                      )}
                    </View>
                  </View>

                  <View
                    className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                      active
                        ? "border-[#059669] bg-[#059669]"
                        : "border-gray-300"
                    }`}
                  >
                    {active && <Check size={14} color="white" />}
                  </View>
                </View>

                {/* Price */}
                <View className="flex-row items-baseline mt-5">
                  <Text className="text-3xl font-extrabold text-gray-900">
                    {plan.price}
                  </Text>
                  <Text className="text-gray-500 text-sm ml-1">
                    {plan.period}
                  </Text>
                </View>

                <Text className="text-gray-500 text-sm mt-1 mb-5">
                  {plan.description}
                </Text>

                <View className="h-px bg-gray-100 mb-4" />

                <Text className="text-gray-900 font-bold text-sm mb-3">
                  What's included
                </Text>

                {plan.features.map((feature, index) => (
                  <View
                    key={index}
                    className="flex-row items-center mb-3 last:mb-0"
                  >
                    <View className="w-5 h-5 rounded-full bg-[#E5F8EF] items-center justify-center">
                      <Check size={12} color="#059669" />
                    </View>
                    <Text className="text-gray-600 text-sm ml-3 flex-1">
                      {feature}
                    </Text>
                  </View>
                ))}
              </Pressable>
            );
          })}
        </View>

        {/* Trust Information */}
        <View className="mx-5 bg-white rounded-2xl p-4 border border-gray-100">
          <View className="flex-row items-center mb-3">
            <ShieldCheck size={19} color="#059669" />
            <Text className="text-gray-900 font-bold ml-2">
              Secure subscription
            </Text>
          </View>

          <View className="flex-row items-center mb-3">
            <Check size={16} color="#059669" />
            <Text className="text-gray-500 text-xs ml-2">
              Secure payment through Google Play
            </Text>
          </View>

          <View className="flex-row items-center mb-3">
            <Clock size={16} color="#059669" />
            <Text className="text-gray-500 text-xs ml-2">
              Manage or cancel through Google Play
            </Text>
          </View>

          <View className="flex-row items-center">
            <Headphones size={16} color="#059669" />
            <Text className="text-gray-500 text-xs ml-2">
              Support whenever you need help
            </Text>
          </View>
        </View>

        {/* Footer Note */}
        <Text className="text-gray-400 text-xs text-center mx-8 mt-5 leading-5">
          Subscription terms, renewal and cancellation
          details will be displayed before purchase.
          Prices are illustrative and subject to your
          Google Play configuration.
        </Text>
      </ScrollView>

      {/* Bottom CTA */}
      <View className="bg-white px-5 pt-4 pb-5 border-t border-gray-100">
        <Pressable
          disabled={isCurrentPlan}
          onPress={() => onSubscribe?.(selectedPlan)}
          className={`rounded-2xl py-4 flex-row items-center justify-center ${
            isCurrentPlan
              ? "bg-gray-200"
              : "bg-[#059669] active:bg-[#047857]"
          }`}
        >
          <Crown
            size={18}
            color={isCurrentPlan ? "#6B7280" : "#FFFFFF"}
          />
          <Text
            className={`font-bold text-base ml-2 ${
              isCurrentPlan ? "text-gray-500" : "text-white"
            }`}
          >
            {isCurrentPlan
              ? "Current Plan"
              : selectedPlan === "free"
              ? "Continue with Free"
              : "Continue to Subscribe"}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default SubscriptionPlansScreen;