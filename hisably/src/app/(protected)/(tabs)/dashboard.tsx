import { View, Text, StatusBar, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Bell,
  Boxes,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  FileText,
  Package,
  ShoppingCart,
  Store,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react-native";

import { useAuthStore } from "../../../../store/auth.store";

const COLORS = {
  green: "#059669",
  darkGreen: "#047857",
  background: "#F7FBF8",
  text: "#111827",
  muted: "#6B7280",
};

type Props = {
  onNavigate?: (screen: string) => void;
};

const salesData = [
  { day: "Mon", value: 36 },
  { day: "Tue", value: 58 },
  { day: "Wed", value: 49 },
  { day: "Thu", value: 76 },
  { day: "Fri", value: 61 },
  { day: "Sat", value: 92 },
  { day: "Sun", value: 72 },
];

const topProducts = [
  { name: "Rice (1kg)", sold: 32, price: "₹60", emoji: "🍚" },
  { name: "Sunflower Oil", sold: 28, price: "₹140", emoji: "🫒" },
  { name: "Maggi Noodles", sold: 24, price: "₹14", emoji: "🍜" },
];

const lowStock = [
  { name: "Sugar (1kg)", stock: 2, emoji: "🛍️" },
  { name: "Detergent", stock: 4, emoji: "🧴" },
  { name: "Biscuits", stock: 5, emoji: "🍪" },
];

const DashboardScreen = ({ onNavigate }: Props) => {
  const navigate = (screen: string) => onNavigate?.(screen);

  const {user} = useAuthStore();

  return (
    <SafeAreaView className="flex-1 bg-[#F7FBF8]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7FBF8" />
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pb-4 pt-2">
        <View className="flex-row items-center gap-2">
          <View className="h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
            <BarChart3 size={26} color={COLORS.green} strokeWidth={3} />
          </View>
          <Text className="text-2xl font-extrabold tracking-tight text-gray-900">
            Hisably
          </Text>
        </View>

        <View className="flex-row items-center gap-4">
          <Pressable
            onPress={() => navigate("Notifications")}
            className="h-10 w-10 items-center justify-center rounded-full bg-white"
            accessibilityLabel="Notifications"
          >
            <Bell size={22} color={COLORS.text} />
            <View className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border border-white bg-red-500" />
          </Pressable>

          <Pressable
            onPress={() => navigate("ShopProfile")}
            className="flex-row items-center gap-2"
          >
            <View className="h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
              <Store size={21} color={COLORS.green} />
            </View>
            <View>
              <Text className="text-xs font-bold text-gray-900">My Shop</Text>
              <Text className="text-[10px] text-gray-500">Owner</Text>
            </View>
            <ChevronDown size={16} color={COLORS.muted} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome */}
        <View className="px-5 pt-2">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-2xl font-extrabold text-gray-900">
                Good Evening!
              </Text>
              <Text className="mt-1 text-sm text-gray-500">
                Here's your business overview
              </Text>
            </View>

            <Pressable className="flex-row items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2">
              <CalendarDays size={16} color={COLORS.muted} />
              <Text className="text-xs font-semibold text-gray-700">Today</Text>
              <ChevronDown size={14} color={COLORS.muted} />
            </Pressable>
          </View>
        </View>

        {/* Business statistics */}
        <View className="mt-5 flex-row flex-wrap justify-between px-5">
          <StatCard
            title="Total Sales"
            value="₹12,480"
            change="+12%"
            positive
            icon={TrendingUp}
            iconBg="bg-emerald-100"
            cardBg="bg-[#E8F8EF]"
          />

          <StatCard
            title="Total Orders"
            value="28"
            change="+7%"
            positive
            icon={ShoppingCart}
            iconBg="bg-blue-100"
            cardBg="bg-[#EAF3FF]"
          />

          <StatCard
            title="Total Products"
            value="186"
            change="-2%"
            positive={false}
            icon={Package}
            iconBg="bg-amber-100"
            cardBg="bg-[#FFF6E7]"
          />

          <StatCard
            title="Customers"
            value="54"
            change="+10%"
            positive
            icon={Users}
            iconBg="bg-pink-100"
            cardBg="bg-[#FFF0F2]"
          />
        </View>

        {/* Quick actions */}
        <View className="mt-7">
          <SectionHeader
            title="Quick Actions"
            action="View All"
            onAction={() => navigate("AllActions")}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              gap: 15,
              paddingTop: 14,
            }}
          >
            <QuickAction
              icon={ShoppingCart}
              label="New Sale"
              bg="bg-emerald-100"
              color="#059669"
              onPress={() => navigate("NewSale")}
            />

            <QuickAction
              icon={Package}
              label="Add Product"
              bg="bg-blue-100"
              color="#2563EB"
              onPress={() => navigate("AddProduct")}
            />

            <QuickAction
              icon={FileText}
              label="Orders"
              bg="bg-purple-100"
              color="#9333EA"
              onPress={() => navigate("Orders")}
            />

            <QuickAction
              icon={Boxes}
              label="Inventory"
              bg="bg-amber-100"
              color="#D97706"
              onPress={() => navigate("Inventory")}
            />

            <QuickAction
              icon={Users}
              label="Customers"
              bg="bg-pink-100"
              color="#E11D48"
              onPress={() => navigate("Customers")}
            />
          </ScrollView>
        </View>

        {/* Sales overview */}
        <View className="mx-5 mt-7 rounded-3xl border border-gray-100 bg-white p-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <BarChart3 size={22} color={COLORS.green} strokeWidth={2.5} />
              <Text className="text-base font-extrabold text-gray-900">
                Sales Overview
              </Text>
            </View>

            <Pressable className="flex-row items-center gap-1 rounded-full bg-gray-50 px-3 py-2">
              <Text className="text-xs font-semibold text-gray-600">
                This Week
              </Text>
              <ChevronDown size={14} color={COLORS.muted} />
            </Pressable>
          </View>

          <View className="mt-4 flex-row items-center gap-3">
            <Text className="text-3xl font-extrabold tracking-tight text-gray-900">
              ₹48,320
            </Text>
            <View className="flex-row items-center gap-1 rounded-full bg-emerald-50 px-2 py-1">
              <ArrowUpRight size={16} color={COLORS.green} />
              <Text className="text-xs font-bold text-emerald-700">18%</Text>
            </View>
          </View>

          <Text className="mt-1 text-xs text-gray-500">
            Compared to previous week
          </Text>

          {/* Simple native bar chart */}
          <View className="mt-5 flex-row items-end justify-between">
            {salesData.map((item) => (
              <View key={item.day} className="flex-1 items-center">
                <View
                  style={{
                    height: item.value * 1.15,
                    maxHeight: 110,
                  }}
                  className={`w-5 rounded-t-lg ${
                    item.day === "Sat" ? "bg-emerald-600" : "bg-emerald-200"
                  }`}
                />
                <Text className="mt-2 text-[10px] text-gray-500">
                  {item.day}
                </Text>
              </View>
            ))}
          </View>
        </View>

       {/* Top products and low stock */}
        <View className="mt-7">
          <SectionHeader
            title="Product Insights"
            action="View All"
            onAction={() => navigate("Inventory")}
          />

          {/* Top products */}
          <View className="mx-5 mt-4 rounded-2xl border border-gray-100 bg-white p-4">
            <View className="mb-4 flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <TrendingUp size={19} color="#D97706" />
                <Text className="font-bold text-gray-900">
                  Top Products
                </Text>
              </View>
              <Pressable onPress={() => navigate("Products")}>
                <ChevronRight size={19} color={COLORS.muted} />
              </Pressable>
            </View>

            {topProducts.map((product, index) => (
              <View
                key={product.name}
                className={`flex-row items-center py-3 ${
                  index < topProducts.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                <View className="h-8 w-8 items-center justify-center rounded-full bg-gray-100">
                  <Text className="text-xs font-bold text-gray-600">
                    {index + 1}
                  </Text>
                </View>

                <View className="ml-3 h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                  <Text className="text-xl">{product.emoji}</Text>
                </View>

                <View className="ml-3 flex-1">
                  <Text className="text-sm font-semibold text-gray-800">
                    {product.name}
                  </Text>
                  <Text className="mt-1 text-xs text-gray-500">
                    {product.price}
                  </Text>
                </View>

                <Text className="text-xs font-semibold text-gray-600">
                  {product.sold} sold
                </Text>
              </View>
            ))}
          </View>

          {/* Low stock */}
          <View className="mx-5 mt-4 rounded-2xl border border-gray-100 bg-white p-4">
            <View className="mb-4 flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <AlertTriangle size={19} color="#DC2626" />
                <Text className="font-bold text-gray-900">
                  Low Stock Alerts
                </Text>
              </View>

              <Pressable onPress={() => navigate("Inventory")}>
                <Text className="text-xs font-semibold text-emerald-700">
                  View All
                </Text>
              </Pressable>
            </View>

            {lowStock.map((item, index) => (
              <View
                key={item.name}
                className={`flex-row items-center py-3 ${
                  index < lowStock.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                <View className="h-10 w-10 items-center justify-center rounded-xl bg-red-50">
                  <Text className="text-xl">{item.emoji}</Text>
                </View>

                <Text className="ml-3 flex-1 text-sm font-medium text-gray-800">
                  {item.name}
                </Text>

                <View className="rounded-full bg-red-50 px-3 py-1">
                  <Text className="text-xs font-bold text-red-600">
                    {item.stock} left
                  </Text>
                </View>
              </View>
            ))}

            <Pressable
              onPress={() => navigate("Inventory")}
              className="mt-3 flex-row items-center justify-center gap-2 rounded-xl bg-red-50 py-3"
            >
              <AlertTriangle size={16} color="#DC2626" />
              <Text className="text-xs font-bold text-red-600">
                Check Inventory
              </Text>
              <ChevronRight size={16} color="#DC2626" />
            </Pressable>
          </View>
        </View>

        {/* Recent orders */}
        <View className="mt-7">
          <SectionHeader
            title="Recent Orders"
            action="See All"
            onAction={() => navigate("Orders")}
          />

          <View className="mx-5 mt-4 rounded-2xl border border-gray-100 bg-white p-4">
            <View className="flex-row items-center">
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                <ShoppingCart size={21} color={COLORS.green} />
              </View>

              <View className="ml-3 flex-1">
                <Text className="text-sm font-bold text-gray-900">
                  Order #ORD-1024
                </Text>
                <Text className="mt-1 text-xs text-gray-500">
                  Walk-in Customer · 10:24 AM
                </Text>
              </View>

              <View className="items-end">
                <Text className="text-sm font-extrabold text-gray-900">
                  ₹350
                </Text>
                <View className="mt-1 rounded-full bg-emerald-100 px-2 py-1">
                  <Text className="text-[10px] font-bold text-emerald-800">
                    Completed
                  </Text>
                </View>
              </View>
            </View>

            <View className="mt-4 border-t border-gray-100 pt-3">
              <Pressable
                onPress={() => navigate("Orders")}
                className="flex-row items-center justify-center gap-1"
              >
                <Text className="text-xs font-bold text-emerald-700">
                  View order history
                </Text>
                <ChevronRight size={15} color={COLORS.green} />
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

/* Reusable statistics card */
function StatCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
  iconBg,
  cardBg,
}: {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ElementType;
  iconBg: string;
  cardBg: string;
}) {
  return (
    <View className={`mb-3 w-[48.5%] rounded-2xl p-3 ${cardBg}`}>
      <View className="flex-row items-center gap-2">
        <View
          className={`h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon
            size={21}
            color={
              title === "Total Orders"
                ? "#2563EB"
                : title === "Total Products"
                  ? "#D97706"
                  : title === "Customers"
                    ? "#E11D48"
                    : COLORS.green
            }
          />
        </View>

        <Text
          numberOfLines={2}
          className="flex-1 text-xs font-medium text-gray-600"
        >
          {title}
        </Text>
      </View>

      <Text className="mt-3 text-xl font-extrabold tracking-tight text-gray-900">
        {value}
      </Text>

      <View className="mt-1 flex-row items-center gap-1">
        {positive ? (
          <TrendingUp size={14} color="#059669" />
        ) : (
          <TrendingDown size={14} color="#DC2626" />
        )}
        <Text
          className={`text-xs font-bold ${
            positive ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {change}
        </Text>
        <Text className="text-[10px] text-gray-500">vs last period</Text>
      </View>
    </View>
  );
}

/* Reusable section heading */
function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action: string;
  onAction?: () => void;
}) {
  return (
    <View className="flex-row items-center justify-between px-5">
      <Text className="text-lg font-extrabold text-gray-900">{title}</Text>

      <Pressable onPress={onAction} className="flex-row items-center gap-1">
        <Text className="text-xs font-semibold text-gray-500">{action}</Text>
        <ChevronRight size={16} color={COLORS.muted} />
      </Pressable>
    </View>
  );
}

/* Reusable quick action */
function QuickAction({
  icon: Icon,
  label,
  bg,
  color,
  onPress,
}: {
  icon: React.ElementType;
  label: string;
  bg: string;
  color: string;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="w-[76px] items-center">
      <View
        className={`h-[68px] w-[76px] items-center justify-center rounded-2xl ${bg}`}
      >
        <Icon size={27} color={color} strokeWidth={1.9} />
      </View>

      <Text
        numberOfLines={2}
        className="mt-2 text-center text-[11px] font-semibold text-gray-700"
      >
        {label}
      </Text>
    </Pressable>
  );
}

/* Reusable bottom tab */
function TabItem({
  icon: Icon,
  label,
  active = false,
  onPress,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="min-w-[54px] items-center gap-1 py-1"
    >
      <Icon
        size={22}
        color={active ? COLORS.green : "#6B7280"}
        strokeWidth={active ? 2.5 : 1.8}
      />
      <Text
        className={`text-[10px] ${
          active ? "font-bold text-emerald-700" : "font-medium text-gray-500"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export default DashboardScreen;
