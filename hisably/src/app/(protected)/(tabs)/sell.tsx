
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  FlatList,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Receipt,
  ShoppingBag,
  CalendarDays,
  Filter,
  X,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  MoreVertical,
  IndianRupee,
} from "lucide-react-native";

type SaleStatus =
  | "Completed"
  | "Pending"
  | "Cancelled"
  | "Refunded";

type Sale = {
  id: string;
  invoiceNumber: string;
  customer: string;
  phone?: string;
  date: string;
  time: string;
  amount: number;
  paymentMethod: "Cash" | "UPI" | "Card" | "Split";
  status: SaleStatus;
  items: number;
};

type Props = {
  onBack?: () => void;
  onSalePress?: (sale: Sale) => void;
  onInvoicePress?: (sale: Sale) => void;
  onRefundPress?: (sale: Sale) => void;
  onNewSale?: () => void;
};

const GREEN = "#059669";

const INITIAL_SALES: Sale[] = [
  {
    id: "1",
    invoiceNumber: "INV-2026-001",
    customer: "Rahul Sharma",
    phone: "9876543210",
    date: "29 Nov 2026",
    time: "10:24 AM",
    amount: 1250,
    paymentMethod: "UPI",
    status: "Completed",
    items: 5,
  },
  {
    id: "2",
    invoiceNumber: "INV-2026-002",
    customer: "Walk-in Customer",
    date: "29 Nov 2026",
    time: "11:15 AM",
    amount: 350,
    paymentMethod: "Cash",
    status: "Completed",
    items: 3,
  },
  {
    id: "3",
    invoiceNumber: "INV-2026-003",
    customer: "Amit Das",
    phone: "9876543211",
    date: "29 Nov 2026",
    time: "12:30 PM",
    amount: 2800,
    paymentMethod: "Card",
    status: "Pending",
    items: 8,
  },
  {
    id: "4",
    invoiceNumber: "INV-2026-004",
    customer: "Priya Roy",
    phone: "9876543212",
    date: "28 Nov 2026",
    time: "04:20 PM",
    amount: 750,
    paymentMethod: "UPI",
    status: "Refunded",
    items: 4,
  },
  {
    id: "5",
    invoiceNumber: "INV-2026-005",
    customer: "Walk-in Customer",
    date: "28 Nov 2026",
    time: "05:45 PM",
    amount: 420,
    paymentMethod: "Cash",
    status: "Completed",
    items: 2,
  },
  {
    id: "6",
    invoiceNumber: "INV-2026-006",
    customer: "Sourav Ghosh",
    phone: "9876543213",
    date: "27 Nov 2026",
    time: "02:10 PM",
    amount: 950,
    paymentMethod: "Split",
    status: "Cancelled",
    items: 6,
  },
  {
    id: "7",
    invoiceNumber: "INV-2026-007",
    customer: "Ananya Das",
    phone: "9876543214",
    date: "27 Nov 2026",
    time: "06:15 PM",
    amount: 1800,
    paymentMethod: "UPI",
    status: "Completed",
    items: 7,
  },
];

const FILTERS = [
  "All",
  "Completed",
  "Pending",
  "Cancelled",
  "Refunded",
] as const;

type FilterType = (typeof FILTERS)[number];

const money = (value: number) =>
  `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function getStatusStyle(status: SaleStatus) {
  switch (status) {
    case "Completed":
      return {
        text: "text-emerald-700",
        bg: "bg-emerald-50",
        color: "#059669",
        icon: CheckCircle2,
      };
    case "Pending":
      return {
        text: "text-amber-700",
        bg: "bg-amber-50",
        color: "#D97706",
        icon: Clock,
      };
    case "Cancelled":
      return {
        text: "text-red-700",
        bg: "bg-red-50",
        color: "#DC2626",
        icon: X,
      };
    case "Refunded":
      return {
        text: "text-purple-700",
        bg: "bg-purple-50",
        color: "#9333EA",
        icon: RotateCcw,
      };
  }
}

export default function SalesHistoryScreen({
  onBack,
  onSalePress,
  onInvoicePress,
  onRefundPress,
  onNewSale,
}: Props) {
  const [sales] = useState<Sale[]>(INITIAL_SALES);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");
  const [dateFilter, setDateFilter] = useState("All");

  const summary = useMemo(() => {
    const completed = sales.filter(
      (sale) => sale.status === "Completed"
    );

    const pending = sales.filter(
      (sale) => sale.status === "Pending"
    );

    return {
      totalSales: completed.reduce(
        (sum, sale) => sum + sale.amount,
        0
      ),
      transactions: completed.length,
      pendingAmount: pending.reduce(
        (sum, sale) => sum + sale.amount,
        0
      ),
      pendingCount: pending.length,
    };
  }, [sales]);

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        sale.invoiceNumber.toLowerCase().includes(query) ||
        sale.customer.toLowerCase().includes(query) ||
        sale.paymentMethod.toLowerCase().includes(query);

      const matchesStatus =
        filter === "All" || sale.status === filter;

      const matchesDate =
        dateFilter === "All" ||
        (dateFilter === "Today" && sale.date === "29 Nov 2026") ||
        (dateFilter === "Yesterday" && sale.date === "28 Nov 2026");

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [sales, search, filter, dateFilter]);

  const renderSale = ({ item }: { item: Sale }) => {
    const status = getStatusStyle(item.status);
    const StatusIcon = status.icon;

    return (
      <Pressable
        onPress={() => onSalePress?.(item)}
        className="mb-3 rounded-2xl border border-gray-100 bg-white p-4"
      >
        {/* Invoice and status */}
        <View className="flex-row items-start justify-between">
          <View className="flex-row items-center gap-3">
            <View className="h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
              <Receipt size={22} color={GREEN} />
            </View>

            <View>
              <Text className="text-sm font-extrabold text-gray-900">
                {item.invoiceNumber}
              </Text>
              <Text className="mt-1 text-xs text-gray-500">
                {item.date} · {item.time}
              </Text>
            </View>
          </View>

          <View className={`flex-row items-center gap-1 rounded-full px-2.5 py-1.5 ${status.bg}`}>
            <StatusIcon size={12} color={status.color} />
            <Text className={`text-[10px] font-bold ${status.text}`}>
              {item.status}
            </Text>
          </View>
        </View>

        {/* Customer */}
        <View className="mt-4 flex-row items-center justify-between">
          <View>
            <Text className="text-[10px] text-gray-400">
              CUSTOMER
            </Text>
            <Text className="mt-1 text-sm font-semibold text-gray-800">
              {item.customer}
            </Text>
          </View>

          <View className="items-end">
            <Text className="text-[10px] text-gray-400">
              TOTAL AMOUNT
            </Text>
            <Text className="mt-1 text-lg font-extrabold text-gray-900">
              {money(item.amount)}
            </Text>
          </View>
        </View>

        {/* Details */}
        <View className="my-3 h-px bg-gray-100" />

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            <ShoppingBag size={15} color="#6B7280" />
            <Text className="text-xs text-gray-500">
              {item.items} items
            </Text>

            <View className="h-3 w-px bg-gray-200" />

            <Text className="text-xs font-medium text-gray-600">
              {item.paymentMethod}
            </Text>
          </View>

          <View className="flex-row items-center gap-1">
            <Text className="text-xs font-bold text-emerald-700">
              View details
            </Text>
            <ChevronRight size={15} color={GREEN} />
          </View>
        </View>

        {/* Actions */}
        <View className="mt-3 flex-row gap-2">
          <Pressable
            onPress={() => onInvoicePress?.(item)}
            className="flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-emerald-50 py-2.5"
          >
            <Receipt size={15} color={GREEN} />
            <Text className="text-xs font-bold text-emerald-700">
              Invoice
            </Text>
          </Pressable>

          {item.status === "Completed" && (
            <Pressable
              onPress={() => onRefundPress?.(item)}
              className="flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-gray-50 py-2.5"
            >
              <RotateCcw size={15} color="#6B7280" />
              <Text className="text-xs font-bold text-gray-600">
                Refund
              </Text>
            </Pressable>
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7FBF8]">
      <StatusBar
        barStyle="dark-content"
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
              Sales History
            </Text>
            <Text className="mt-0.5 text-xs text-gray-500">
              Track all your transactions
            </Text>
          </View>
        </View>

        <Pressable
          onPress={onNewSale}
          className="h-10 w-10 items-center justify-center rounded-xl bg-emerald-600"
        >
          <ShoppingBag size={21} color="#FFFFFF" />
        </Pressable>
      </View>

      <FlatList
        data={filteredSales}
        keyExtractor={(item) => item.id}
        renderItem={renderSale}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 30,
          flexGrow: 1,
        }}
        ListHeaderComponent={
          <View>
            {/* Summary card */}
            <View className="mb-5 rounded-3xl bg-emerald-700 p-5">
              <Text className="text-sm font-medium text-emerald-100">
                Total completed sales
              </Text>

              <Text className="mt-2 text-3xl font-extrabold text-white">
                {money(summary.totalSales)}
              </Text>

              <View className="mt-5 flex-row gap-3">
                <View className="flex-1 rounded-xl bg-white/10 p-3">
                  <View className="flex-row items-center gap-1">
                    <ArrowUpRight size={15} color="#D1FAE5" />
                    <Text className="text-[10px] text-emerald-100">
                      Transactions
                    </Text>
                  </View>
                  <Text className="mt-2 text-xl font-bold text-white">
                    {summary.transactions}
                  </Text>
                </View>

                <View className="flex-1 rounded-xl bg-white/10 p-3">
                  <View className="flex-row items-center gap-1">
                    <Clock size={15} color="#FDE68A" />
                    <Text className="text-[10px] text-emerald-100">
                      Pending amount
                    </Text>
                  </View>
                  <Text className="mt-2 text-xl font-bold text-white">
                    {money(summary.pendingAmount)}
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
                placeholder="Search invoice or customer..."
                placeholderTextColor="#9CA3AF"
                className="h-12 flex-1 text-sm text-gray-900"
                returnKeyType="search"
              />

              {search.length > 0 && (
                <Pressable onPress={() => setSearch("")}>
                  <X size={18} color="#6B7280" />
                </Pressable>
              )}
            </View>

            {/* Date filter */}
            <View className="mb-4 flex-row items-center gap-2">
              <CalendarDays size={17} color="#6B7280" />

              {["All", "Today", "Yesterday"].map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setDateFilter(item)}
                  className={`rounded-lg px-3 py-2 ${
                    dateFilter === item
                      ? "bg-emerald-100"
                      : "bg-white"
                  }`}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      dateFilter === item
                        ? "text-emerald-800"
                        : "text-gray-500"
                    }`}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Status filters */}
            <View className="mb-4">
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8 }}
              >
                {FILTERS.map((item) => {
                  const active = filter === item;

                  return (
                    <Pressable
                      key={item}
                      onPress={() => setFilter(item)}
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

            {/* List title */}
            <View className="mb-3 flex-row items-center justify-between">
              <View>
                <Text className="text-lg font-extrabold text-gray-900">
                  Transactions
                </Text>
                <Text className="mt-1 text-xs text-gray-500">
                  {filteredSales.length} transactions found
                </Text>
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-16">
            <View className="h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
              <Receipt size={30} color={GREEN} />
            </View>

            <Text className="mt-4 text-base font-bold text-gray-900">
              No transactions found
            </Text>

            <Text className="mt-2 text-center text-sm text-gray-500">
              Try changing your search or filters.
            </Text>

            <Pressable
              onPress={() => {
                setSearch("");
                setFilter("All");
                setDateFilter("All");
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
}
