import {
  ArrowDownUp,
  Boxes,
  ChevronLeft,
  MoreVertical,
  Package,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react-native";
import {
  View,
  Text,
  Pressable,
  StatusBar,
  FlatList,
  TextInput,
  ScrollView,
} from "react-native";
import { useMemo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const GREEN = "#059669";
type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  unit: string;
  emoji: string;
};
type Props = {
  onBack?: () => void;
  onAddProduct?: () => void;
  onProductPress?: (product: Product) => void;
  onEditProduct?: (product: Product) => void;
};

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Rice (1kg)",
    sku: "PRD-001",
    category: "Groceries",
    price: 60,
    stock: 50,
    unit: "pcs",
    emoji: "🍚",
  },
  {
    id: "2",
    name: "Sunflower Oil (1L)",
    sku: "PRD-002",
    category: "Groceries",
    price: 140,
    stock: 32,
    unit: "pcs",
    emoji: "🫒",
  },
  {
    id: "3",
    name: "Maggi Noodles",
    sku: "PRD-003",
    category: "Snacks",
    price: 14,
    stock: 120,
    unit: "pcs",
    emoji: "🍜",
  },
  {
    id: "4",
    name: "Detergent (1kg)",
    sku: "PRD-004",
    category: "Household",
    price: 80,
    stock: 4,
    unit: "pcs",
    emoji: "🧴",
  },
  {
    id: "5",
    name: "Sugar (1kg)",
    sku: "PRD-005",
    category: "Groceries",
    price: 45,
    stock: 2,
    unit: "pcs",
    emoji: "🛍️",
  },
  {
    id: "6",
    name: "Biscuits",
    sku: "PRD-006",
    category: "Snacks",
    price: 20,
    stock: 5,
    unit: "pcs",
    emoji: "🍪",
  },
  {
    id: "7",
    name: "Bathing Soap",
    sku: "PRD-007",
    category: "Personal Care",
    price: 35,
    stock: 0,
    unit: "pcs",
    emoji: "🧼",
  },
];

const CATEGORIES = ["All", "Groceries", "Snacks", "Household", "Personal Care"];

const FILTERS = ["All", "Low Stock", "Out of Stock"];

type StockFilter = (typeof FILTERS)[number];

function getStockStatus(stock: number) {
  if (stock === 0) {
    return {
      label: "Out of stock",
      color: "#DC2626",
      bg: "bg-red-50",
      dot: "#DC2626",
    };
  }

  if (stock <= 5) {
    return {
      label: "Low stock",
      color: "#D97706",
      bg: "bg-amber-50",
      dot: "#D97706",
    };
  }

  return {
    label: "In stock",
    color: "#059669",
    bg: "bg-emerald-50",
    dot: "#059669",
  };
}

const ProductsScreen = ({
  onBack,
  onAddProduct,
  onProductPress,
  onEditProduct,
}: Props) => {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [stockFilter, setStockFilter] = useState<StockFilter>("All");
  const [sortByPrice, setSortByPrice] = useState(false);
  const [menuProductId, setMenuProductId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesStock =
        stockFilter === "All" ||
        (stockFilter === "Low Stock" &&
          product.stock > 0 &&
          product.stock <= 5) ||
        (stockFilter === "Out of Stock" && product.stock === 0);

      return matchesSearch && matchesCategory && matchesStock;
    });
    if (sortByPrice) {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    return result;
  }, [products, search, category, stockFilter, sortByPrice]);

  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= 5,
  ).length;
  const outOfStockCount = products.filter(
    (product) => product.stock === 0,
  ).length;
  const totalInventoryValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0,
  );

  const renderProduct = ({ item }: { item: Product }) => {
    const status = getStockStatus(item.stock);
    const isMenuOpen = menuProductId === item.id;

    return (
      <View className="mb-3 rounded-2xl border border-gray-100 bg-white p-3">
        <View className="flex-row items-start">
          {/* Product image placeholder */}
          <Pressable
            onPress={() => onProductPress?.(item)}
            className="h-[76px] w-[76px] items-center justify-center rounded-2xl bg-[#F3F8F5]"
          >
            <Text className="text-4xl">{item.emoji}</Text>
          </Pressable>

          {/* Product details */}
          <Pressable
            onPress={() => onProductPress?.(item)}
            className="ml-3 flex-1"
          >
            <Text className="text-sm font-bold text-gray-900">{item.name}</Text>

            <Text className="mt-1 text-xs text-gray-400">SKU: {item.sku}</Text>

            <View className="mt-2 self-start rounded-md bg-gray-100 px-2 py-1">
              <Text className="text-[10px] font-medium text-gray-600">
                {item.category}
              </Text>
            </View>
          </Pressable>

          {/* Product actions */}
          <View className="items-end">
            <Pressable
              onPress={() => setMenuProductId(isMenuOpen ? null : item.id)}
              className="h-8 w-8 items-center justify-center rounded-full"
              accessibilityLabel={`Actions for ${item.name}`}
            >
              <MoreVertical size={20} color="#6B7280" />
            </Pressable>

            {isMenuOpen && (
              <View className="absolute right-0 top-9 z-20 w-32 rounded-xl border border-gray-100 bg-white p-1 shadow-lg">
                <Pressable
                  onPress={() => {
                    setMenuProductId(null);
                    onEditProduct?.(item);
                  }}
                  className="rounded-lg px-3 py-2"
                >
                  <Text className="text-xs font-semibold text-gray-700">
                    Edit product
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    setMenuProductId(null);
                    onProductPress?.(item);
                  }}
                  className="rounded-lg px-3 py-2"
                >
                  <Text className="text-xs font-semibold text-gray-700">
                    View details
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>

        <View className="my-3 h-px bg-gray-100" />

        {/* Price and stock */}
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-[11px] text-gray-500">Selling price</Text>
            <Text className="mt-1 text-lg font-extrabold text-gray-900">
              ₹{item.price.toLocaleString("en-IN")}
              <Text className="text-xs font-medium text-gray-500">
                {" "}
                / {item.unit}
              </Text>
            </Text>
          </View>

          <View className="items-end">
            <View className="flex-row items-center gap-1">
              <View
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: status.dot }}
              />
              <Text
                className="text-xs font-semibold"
                style={{ color: status.color }}
              >
                {status.label}
              </Text>
            </View>

            <Text className="mt-1 text-sm font-bold text-gray-800">
              {item.stock} {item.unit}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7FBF8]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7FBF8" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pb-4 pt-2">
        <View className="flex-row items-center gap-3">

          <View>
            <Text className="text-xl font-extrabold text-gray-900">
              Products
            </Text>
            <Text className="mt-0.5 text-xs text-gray-500">
              Manage your inventory
            </Text>
          </View>
        </View>

        <Pressable
          onPress={()=> router.push("/(protected)/product/scan")}
          className="h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600"
          accessibilityLabel="Add product"
        >
          <Plus size={25} color="#FFFFFF" />
        </Pressable>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 4,
          paddingBottom: 28,
          flexGrow: 1,
        }}
        ListHeaderComponent={
          <View>
            {/* Inventory summary */}
            <View className="mb-5 rounded-3xl bg-emerald-700 p-5">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-sm font-medium text-emerald-100">
                    Total inventory value
                  </Text>
                  <Text className="mt-2 text-3xl font-extrabold text-white">
                    ₹{totalInventoryValue.toLocaleString("en-IN")}
                  </Text>
                  <Text className="mt-1 text-xs text-emerald-100">
                    Based on selling price × current stock
                  </Text>
                </View>

                <View className="h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <Boxes size={30} color="#FFFFFF" />
                </View>
              </View>

              <View className="mt-5 flex-row gap-3">
                <View className="flex-1 rounded-xl bg-white/10 p-3">
                  <Text className="text-xs text-emerald-100">
                    Total products
                  </Text>
                  <Text className="mt-1 text-xl font-bold text-white">
                    {products.length}
                  </Text>
                </View>

                <View className="flex-1 rounded-xl bg-white/10 p-3">
                  <Text className="text-xs text-emerald-100">Low stock</Text>
                  <Text className="mt-1 text-xl font-bold text-white">
                    {lowStockCount}
                  </Text>
                </View>

                <View className="flex-1 rounded-xl bg-white/10 p-3">
                  <Text className="text-xs text-emerald-100">Out of stock</Text>
                  <Text className="mt-1 text-xl font-bold text-white">
                    {outOfStockCount}
                  </Text>
                </View>
              </View>
            </View>

            {/* Search */}
            <View className="mb-4 flex-row items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3">
              <Search size={20} color="#9CA3AF" />

              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search name, SKU or category..."
                placeholderTextColor="#9CA3AF"
                className="h-12 flex-1 text-sm text-gray-900"
                returnKeyType="search"
                accessibilityLabel="Search products"
              />

              {search.length > 0 && (
                <Pressable onPress={() => setSearch("")}>
                  <X size={18} color="#6B7280" />
                </Pressable>
              )}
            </View>

            {/* Category filters */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="mb-4"
              contentContainerStyle={{ gap: 8 }}
            >
              {CATEGORIES.map((item) => {
                const active = category === item;

                return (
                  <Pressable
                    key={item}
                    onPress={() => setCategory(item)}
                    className={`rounded-full border px-4 py-2.5 ${
                      active
                        ? "border-emerald-600 bg-emerald-600"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <Text
                      className={`text-xs font-semibold ${
                        active ? "text-white" : "text-gray-600"
                      }`}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Stock filters */}
            <View className="mb-5 flex-row items-center gap-2">
              <SlidersHorizontal size={17} color="#6B7280" />

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8 }}
              >
                {FILTERS.map((item) => {
                  const active = stockFilter === item;

                  return (
                    <Pressable
                      key={item}
                      onPress={() => setStockFilter(item)}
                      className={`rounded-lg px-3 py-2 ${
                        active ? "bg-emerald-100" : "bg-white"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          active ? "text-emerald-800" : "text-gray-500"
                        }`}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              <Pressable
                onPress={() => setSortByPrice((value) => !value)}
                className="h-9 w-9 items-center justify-center rounded-xl bg-white"
                accessibilityLabel="Toggle price sorting"
              >
                <ArrowDownUp size={17} color={GREEN} />
              </Pressable>
            </View>

            {/* Product list heading */}
            <View className="mb-3 flex-row items-center justify-between">
              <View>
                <Text className="text-lg font-extrabold text-gray-900">
                  All Products
                </Text>
                <Text className="mt-1 text-xs text-gray-500">
                  {filteredProducts.length} products found
                </Text>
              </View>

              <Pressable
                onPress={onAddProduct}
                className="flex-row items-center gap-1 rounded-xl bg-emerald-100 px-3 py-2"
              >
                <Plus size={15} color={GREEN} />
                <Text className="text-xs font-bold text-emerald-800">
                  Add New
                </Text>
              </Pressable>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-16">
            <View className="h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
              <Package size={30} color={GREEN} />
            </View>

            <Text className="mt-4 text-base font-bold text-gray-900">
              No products found
            </Text>

            <Text className="mt-2 text-center text-sm text-gray-500">
              Try another search or change your filters.
            </Text>

            <Pressable
              onPress={() => {
                setSearch("");
                setCategory("All");
                setStockFilter("All");
              }}
              className="mt-4 rounded-xl bg-emerald-600 px-5 py-3"
            >
              <Text className="text-sm font-bold text-white">
                Clear filters
              </Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default ProductsScreen;
