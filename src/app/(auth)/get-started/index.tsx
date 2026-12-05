import { router } from "expo-router";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  ShoppingBag,
  TrendingUp,
} from "lucide-react-native";
import {
  View,
  Text,
  Image,
  useWindowDimensions,
  StatusBar,
  ScrollView,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GetStartedScreen = () => {
  const { width } = useWindowDimensions();
  const illustrationHeight = Math.min(width * 0.88, 340);

  return (
    <SafeAreaView className="flex-1 bg-[#F7FBF8]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7FBF8" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 24,
          paddingTop: 12,
          paddingBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Decorative background */}
        <View className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary-100/70" />
        <View className="absolute -right-12 top-72 h-28 w-28 rounded-full bg-primary-100/70" />

        {/* Hisably brand */}
        <View className="mt-auto mb-6 flex-row items-center justify-center gap-2">
          <Image
            source={require("@/assets/images/logo.png")}
            className="w-40 h-40"
            resizeMode="contain"
          />
        </View>

        {/* Storefront illustration */}
        <View
          style={{ height: illustrationHeight }}
          className="relative mb-7 items-center justify-center overflow-hidden rounded-[30px] bg-[#E5F8EF] hidden"
        >
          <View className="absolute -right-8 -top-12 h-44 w-44 rounded-full bg-white/50" />
          <View className="absolute -left-12 bottom-8 h-32 w-32 rounded-full bg-[#D1FAE5]" />

          {/* Sales card */}
          <View className="absolute left-3 right-3 top-4 z-10 flex-row items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#DDF8EA]">
              <TrendingUp size={21} color="#059669" />
            </View>

            <View className="flex-1">
              <Text className="text-xs text-gray-500">Total Sales</Text>
              <Text className="mt-1 text-lg font-extrabold text-gray-900">
                ₹24,580
              </Text>
            </View>

            <View className="flex-row items-end gap-1">
              {[14, 23, 18, 32].map((height, index) => (
                <View
                  key={index}
                  style={{ height }}
                  className="w-1.5 rounded-full bg-emerald-400"
                />
              ))}
            </View>
          </View>

          {/* Shop illustration */}
          <View className="mt-10 w-44 items-center">
            <View className="h-3 w-full rounded-t-md bg-emerald-700" />

            <View className="h-8 w-[94%] flex-row overflow-hidden rounded-b-xl border-b-2 border-emerald-700">
              {[0, 1, 2, 3, 4].map((item) => (
                <View
                  key={item}
                  className={`flex-1 border-x border-white ${
                    item % 2 === 0 ? "bg-emerald-400" : "bg-white"
                  }`}
                />
              ))}
            </View>

            <View className="h-20 w-[87%] flex-row items-center justify-around border-2 border-emerald-200 bg-white">
              <View className="h-12 w-14 flex-row border-2 border-emerald-200 bg-emerald-50">
                <View className="flex-1 border-r border-emerald-200" />
                <View className="flex-1" />
              </View>

              <View className="h-16 w-9 justify-center border-2 border-emerald-200 bg-emerald-100">
                <View className="ml-auto mr-1 h-1 w-1 rounded-full bg-emerald-700" />
              </View>
            </View>

            <View className="h-2 w-[108%] rounded-full bg-emerald-300" />
          </View>
          {/* Inventory card */}
          <View className="absolute bottom-4 left-3 flex-row items-center gap-2 rounded-xl bg-white p-3 shadow-sm">
            <View className="h-9 w-9 items-center justify-center rounded-lg bg-teal-50">
              <Boxes size={22} color="#0D9488" />
            </View>

            <View>
              <Text className="text-xs font-bold text-gray-900">Inventory</Text>
              <Text className="mt-0.5 text-[10px] text-gray-500">
                Manage your stock
              </Text>
            </View>
          </View>

          {/* Decorative shopping icon */}
          <View className="absolute bottom-5 right-4 h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
            <ShoppingBag size={26} color="#059669" />
          </View>
        </View>

        {/* Heading */}
        <View className="items-center">
          <View className="mb-4 flex-row items-center gap-2 rounded-full bg-primary-100 px-4 py-2">
            <View className="h-2 w-2 rounded-full bg-primary-600" />
            <Text className="text-[10px] font-extrabold tracking-widest text-primary-800">
              YOUR BUSINESS, SIMPLIFIED
            </Text>
          </View>

          <Text className="text-center text-[34px] font-extrabold leading-[42px] tracking-tight text-gray-900">
            Manage Your{"\n"}
            Business <Text className="text-primary-600">Simply.</Text>
          </Text>

          <Text className="mt-3 max-w-[320px] text-center text-sm leading-6 text-gray-500">
            Track sales, manage inventory, and grow your business — all from one
            simple app.
          </Text>
        </View>

        {/* Feature highlights */}
        <View className="mt-auto flex-row items-center justify-evenly">
          <Feature icon={ShoppingBag} label="Sales" />
          <View className="h-9 w-px bg-gray-200" />
          <Feature icon={Boxes} label="Inventory" />
          <View className="h-9 w-px bg-gray-200" />
          <Feature icon={BarChart3} label="Reports" />
        </View>

        {/* Get Started button */}
        <View className="mt-10">
          <Pressable
            onPress={() => router.push("/(auth)/login")}
            accessibilityRole="button"
            accessibilityLabel="Get started with Hisably"
            className="min-h-14 flex-row items-center justify-center gap-3 rounded-2xl bg-primary-600 active:bg-primary-700"
          >
            <Text className="text-base font-bold text-white">Get Started</Text>
            <ArrowRight size={21} color="#FFFFFF" strokeWidth={2.5} />
          </Pressable>

          <Text className="mt-3 text-center text-[11px] text-gray-400">
            Everything your business needs, in one place.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

function Feature({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <View className="flex-1 items-center gap-2">
      <View className="h-11 w-11 items-center justify-center rounded-2xl bg-primary-100">
        <Icon size={20} color="#3B82F6" />
      </View>

      <Text className="text-xs font-semibold text-gray-700">{label}</Text>
    </View>
  );
}

export default GetStartedScreen;
