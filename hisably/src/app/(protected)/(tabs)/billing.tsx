
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Search,
  ChevronLeft,
  ShoppingCart,
  Plus,
  Minus,
  X,
  ScanBarcode,
  Trash2,
  Tag,
  UserRound,
  ChevronDown,
  Package,
  ShoppingBag,
  Receipt,
} from "lucide-react-native";

import { StatusBar } from "expo-status-bar";

const GREEN = "#059669";

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  emoji: string;
};

type CartItem = Product & {
  quantity: number;
};

type Props = {
  onBack?: () => void;
  onCheckout?: (data: {
    items: CartItem[];
    subtotal: number;
    discount: number;
    total: number;
  }) => void;
  onScanBarcode?: () => void;
};

const PRODUCTS: Product[] = [
  { id: "1", name: "Rice (1kg)", category: "Groceries", price: 60, stock: 50, emoji: "🍚" },
  { id: "2", name: "Sunflower Oil", category: "Groceries", price: 140, stock: 32, emoji: "🫒" },
  { id: "3", name: "Maggi Noodles", category: "Snacks", price: 14, stock: 120, emoji: "🍜" },
  { id: "4", name: "Detergent (1kg)", category: "Household", price: 80, stock: 4, emoji: "🧴" },
  { id: "5", name: "Sugar (1kg)", category: "Groceries", price: 45, stock: 20, emoji: "🛍️" },
  { id: "6", name: "Biscuits", category: "Snacks", price: 20, stock: 5, emoji: "🍪" },
  { id: "7", name: "Bathing Soap", category: "Personal Care", price: 35, stock: 25, emoji: "🧼" },
  { id: "8", name: "Milk (500ml)", category: "Groceries", price: 30, stock: 18, emoji: "🥛" },
];

const CATEGORIES = [
  "All",
  "Groceries",
  "Snacks",
  "Household",
  "Personal Care",
];

const money = (value: number) =>
  `₹${value.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

export default function BillingScreen({
  onBack,
  onCheckout,
  onScanBarcode,
}: Props) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discountInput, setDiscountInput] = useState("0");
  const [customer, setCustomer] = useState("Walk-in Customer");

  const discountPercent = Math.min(
    100,
    Math.max(0, Number(discountInput) || 0)
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discount = (subtotal * discountPercent) / 100;
  const total = Math.max(0, subtotal - discount);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;

    setCart((current) => {
      const existing = current.find(
        (item) => item.id === product.id
      );

      if (existing) {
        if (existing.quantity >= product.stock) return current;

        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (
    productId: string,
    change: number
  ) => {
    setCart((current) =>
      current
        .map((item) => {
          if (item.id !== productId) return item;

          const newQuantity = Math.min(
            item.stock,
            item.quantity + change
          );

          return { ...item, quantity: newQuantity };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId: string) => {
    setCart((current) =>
      current.filter((item) => item.id !== productId)
    );
  };

  const checkout = () => {
    if (cart.length === 0) return;

    onCheckout?.({
      items: cart,
      subtotal,
      discount,
      total,
    });
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const cartItem = cart.find(
      (product) => product.id === item.id
    );

    const quantity = cartItem?.quantity ?? 0;
    const outOfStock = item.stock <= 0;

    return (
      <View className="mb-3 w-[48.5%] overflow-hidden rounded-2xl border border-gray-100 bg-white">
        <View className="relative h-28 items-center justify-center bg-[#F0F8F3]">
          <Text className="text-5xl">{item.emoji}</Text>

          {quantity > 0 && (
            <View className="absolute right-2 top-2 h-6 min-w-6 items-center justify-center rounded-full bg-emerald-600 px-2">
              <Text className="text-[10px] font-bold text-white">
                {quantity}
              </Text>
            </View>
          )}

          {outOfStock && (
            <View className="absolute inset-0 items-center justify-center bg-black/30">
              <Text className="rounded-full bg-white px-3 py-1 text-[10px] font-bold text-red-600">
                Out of stock
              </Text>
            </View>
          )}
        </View>

        <View className="p-3">
          <Text
            numberOfLines={1}
            className="text-sm font-bold text-gray-900"
          >
            {item.name}
          </Text>

          <Text className="mt-1 text-[10px] text-gray-500">
            Stock: {item.stock}
          </Text>

          <View className="mt-3 flex-row items-center justify-between">
            <Text className="text-base font-extrabold text-emerald-700">
              {money(item.price)}
            </Text>

            {quantity === 0 ? (
              <Pressable
                disabled={outOfStock}
                onPress={() => addToCart(item)}
                className="h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 disabled:bg-gray-300"
              >
                <Plus size={20} color="#FFFFFF" />
              </Pressable>
            ) : (
              <View className="flex-row items-center gap-2">
                <Pressable
                  onPress={() => updateQuantity(item.id, -1)}
                  className="h-8 w-8 items-center justify-center rounded-lg bg-emerald-50"
                >
                  <Minus size={15} color={GREEN} />
                </Pressable>

                <Text className="min-w-4 text-center text-sm font-bold text-gray-900">
                  {quantity}
                </Text>

                <Pressable
                  disabled={quantity >= item.stock}
                  onPress={() => addToCart(item)}
                  className="h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 disabled:bg-gray-300"
                >
                  <Plus size={15} color="#FFFFFF" />
                </Pressable>
              </View>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7FBF8]">
      <StatusBar
        style="dark-content"
        backgroundColor="#F7FBF8"
      />

      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pb-4 pt-2">
        <View className="flex-row items-center gap-3">
          <Pressable
            onPress={onBack}
            className="h-10 w-10 items-center justify-center rounded-xl bg-white"
          >
            <ChevronLeft size={23} color="#111827" />
          </Pressable>

          <View>
            <Text className="text-xl font-extrabold text-gray-900">
              New Sale
            </Text>
            <Text className="mt-0.5 text-xs text-gray-500">
              Create a new order
            </Text>
          </View>
        </View>

        <View className="h-11 w-11 items-center justify-center rounded-xl bg-emerald-100">
          <ShoppingCart size={22} color={GREEN} />
          {totalItems > 0 && (
            <View className="absolute -right-1 -top-1 h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1">
              <Text className="text-[9px] font-bold text-white">
                {totalItems}
              </Text>
            </View>
          )}
        </View>
      </View>

      <ScrollView
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 25 }}
      >
        {/* Customer selection */}
        <View className="mx-5 mb-4 flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white p-3">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <UserRound size={21} color={GREEN} />
            </View>

            <View>
              <Text className="text-[10px] text-gray-500">
                Customer
              </Text>
              <Text className="mt-1 text-sm font-bold text-gray-900">
                {customer}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() =>
              setCustomer((current) =>
                current === "Walk-in Customer"
                  ? "Regular Customer"
                  : "Walk-in Customer"
              )
            }
            className="flex-row items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2"
          >
            <Text className="text-xs font-bold text-emerald-700">
              Change
            </Text>
            <ChevronDown size={14} color={GREEN} />
          </Pressable>
        </View>

        {/* Search products */}
        <View className="mx-5 mb-4 flex-row items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3">
          <Search size={20} color="#9CA3AF" />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search products..."
            placeholderTextColor="#9CA3AF"
            className="h-12 flex-1 text-sm text-gray-900"
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <X size={18} color="#6B7280" />
            </Pressable>
          )}

          <View className="h-6 w-px bg-gray-200" />

          <Pressable
            onPress={onScanBarcode}
            className="h-9 w-9 items-center justify-center"
            accessibilityLabel="Scan barcode"
          >
            <ScanBarcode size={23} color={GREEN} />
          </Pressable>
        </View>

        {/* Categories */}
        <View className="mb-5">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              gap: 8,
            }}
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
        </View>

        {/* Products heading */}
        <View className="mb-3 flex-row items-center justify-between px-5">
          <View>
            <Text className="text-lg font-extrabold text-gray-900">
              Select Products
            </Text>
            <Text className="mt-1 text-xs text-gray-500">
              {filteredProducts.length} products available
            </Text>
          </View>

          <View className="flex-row items-center gap-1">
            <Package size={16} color={GREEN} />
            <Text className="text-xs font-semibold text-emerald-700">
              Products
            </Text>
          </View>
        </View>

        {/* Product grid */}
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          ListEmptyComponent={
            <View className="items-center py-10">
              <Package size={32} color="#9CA3AF" />
              <Text className="mt-3 font-bold text-gray-700">
                No products found
              </Text>
              <Text className="mt-1 text-xs text-gray-500">
                Try searching another product.
              </Text>
            </View>
          }
        />

        {/* Cart */}
        <View className="mx-5 mt-5 rounded-3xl border border-gray-100 bg-white p-4">
          <View className="mb-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <ShoppingBag size={21} color={GREEN} />
              <Text className="text-base font-extrabold text-gray-900">
                Current Cart
              </Text>
              <View className="rounded-full bg-emerald-100 px-2 py-1">
                <Text className="text-[10px] font-bold text-emerald-800">
                  {totalItems}
                </Text>
              </View>
            </View>

            {cart.length > 0 && (
              <Pressable
                onPress={() => setCart([])}
                className="flex-row items-center gap-1"
              >
                <Trash2 size={15} color="#DC2626" />
                <Text className="text-xs font-semibold text-red-600">
                  Clear
                </Text>
              </Pressable>
            )}
          </View>

          {cart.length === 0 ? (
            <View className="items-center rounded-2xl bg-gray-50 py-8">
              <View className="h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
                <ShoppingCart size={27} color={GREEN} />
              </View>
              <Text className="mt-3 text-sm font-bold text-gray-800">
                Your cart is empty
              </Text>
              <Text className="mt-1 text-xs text-gray-500">
                Add products to start a new sale.
              </Text>
            </View>
          ) : (
            cart.map((item) => (
              <View
                key={item.id}
                className="mb-3 flex-row items-center"
              >
                <View className="h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                  <Text className="text-2xl">{item.emoji}</Text>
                </View>

                <View className="ml-3 flex-1">
                  <Text className="text-sm font-bold text-gray-900">
                    {item.name}
                  </Text>
                  <Text className="mt-1 text-xs text-gray-500">
                    {money(item.price)} × {item.quantity}
                  </Text>
                </View>

                <View className="flex-row items-center gap-2">
                  <Pressable
                    onPress={() => updateQuantity(item.id, -1)}
                    className="h-7 w-7 items-center justify-center rounded-lg bg-gray-100"
                  >
                    <Minus size={13} color="#374151" />
                  </Pressable>

                  <Text className="min-w-4 text-center text-sm font-bold text-gray-900">
                    {item.quantity}
                  </Text>

                  <Pressable
                    disabled={item.quantity >= item.stock}
                    onPress={() => addToCart(item)}
                    className="h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 disabled:bg-gray-100"
                  >
                    <Plus size={13} color={GREEN} />
                  </Pressable>
                </View>

                <View className="ml-3 items-end">
                  <Text className="text-sm font-bold text-gray-900">
                    {money(item.price * item.quantity)}
                  </Text>
                  <Pressable
                    onPress={() => removeItem(item.id)}
                    className="mt-1"
                  >
                    <X size={15} color="#DC2626" />
                  </Pressable>
                </View>
              </View>
            ))
          )}

          {/* Discount */}
          {cart.length > 0 && (
            <View className="mt-2 flex-row items-center justify-between border-t border-gray-100 pt-4">
              <View className="flex-row items-center gap-2">
                <View className="h-9 w-9 items-center justify-center rounded-xl bg-amber-50">
                  <Tag size={18} color="#D97706" />
                </View>
                <View>
                  <Text className="text-xs font-bold text-gray-800">
                    Discount
                  </Text>
                  <Text className="text-[10px] text-gray-500">
                    Percentage discount
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center rounded-xl border border-gray-200 px-3">
                <TextInput
                  value={discountInput}
                  onChangeText={(value) =>
                    setDiscountInput(
                      value.replace(/[^0-9.]/g, "")
                    )
                  }
                  keyboardType="decimal-pad"
                  className="h-10 w-12 text-center text-sm font-bold text-gray-900"
                  maxLength={6}
                />
                <Text className="text-sm font-bold text-gray-500">
                  %
                </Text>
              </View>
            </View>
          )}

          {/* Bill summary */}
          {cart.length > 0 && (
            <View className="mt-4 border-t border-dashed border-gray-200 pt-4">
              <BillRow label="Subtotal" value={money(subtotal)} />

              <View className="mt-3">
                <BillRow
                  label={`Discount (${discountPercent}%)`}
                  value={`- ${money(discount)}`}
                  valueColor="#059669"
                />
              </View>

              <View className="mt-4 flex-row items-center justify-between border-t border-gray-100 pt-4">
                <Text className="text-base font-extrabold text-gray-900">
                  Total Amount
                </Text>
                <Text className="text-2xl font-extrabold text-emerald-700">
                  {money(total)}
                </Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Checkout footer */}
      <View className="border-t border-gray-100 bg-white px-5 pb-3 pt-3">
        <View className="mb-3 flex-row items-center justify-between">
          <View>
            <Text className="text-xs text-gray-500">
              Total Payable
            </Text>
            <Text className="mt-1 text-xl font-extrabold text-gray-900">
              {money(total)}
            </Text>
          </View>

          <View className="items-end">
            <Text className="text-xs text-gray-500">
              Items
            </Text>
            <Text className="mt-1 text-sm font-bold text-gray-900">
              {totalItems} items
            </Text>
          </View>
        </View>

        <Pressable
          disabled={cart.length === 0}
          onPress={checkout}
          className="min-h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-emerald-600 active:bg-emerald-700 disabled:bg-gray-300"
        >
          <Receipt size={19} color="#FFFFFF" />
          <Text className="text-base font-bold text-white">
            Proceed to Payment
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function BillRow({
  label,
  value,
  valueColor = "#374151",
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-sm text-gray-500">{label}</Text>
      <Text
        className="text-sm font-semibold"
        style={{ color: valueColor }}
      >
        {value}
      </Text>
    </View>
  );
}
