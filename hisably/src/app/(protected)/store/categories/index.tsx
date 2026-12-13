import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  Alert,
  Switch,
} from "react-native";
import {
  Search,
  Plus,
  Folder,
  Edit3,
  Trash2,
  MoreVertical,
  Check,
  Package,
} from "lucide-react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import Loader from "@/components/ui/Loader";
import CategoryForm from "@/components/form/CategoryForm";

import { Category } from "@/types/category.types";
import { useCategoryStore } from "@/store/category.store";

import AppHeader from "@/components/layout/Header";
import { notify } from "@/utils/notification";

export default function StoreCategoriesScreen() {
  const {
    loadCategories,
    categories,
    crateCategory,
    editCategory,
    removeCategory,
    isLoading,
    error,
    setError,
  } = useCategoryStore();

  useEffect(() => {
    loadCategories();
  }, []);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | "Active" | "Inactive">("All");
  const [modalVisible, setModalVisible] = useState(false);

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [menuCategory, setMenuCategory] = useState<Category | null>(null);

  const categoryList = Array.isArray(categories) ? categories : [];
  const filteredCategories = categoryList.filter((category) => {
    const matchesSearch = (category.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Active" && category.isActive) ||
      (filter === "Inactive" && !category.isActive);

    return matchesSearch && matchesFilter;
  });

  const totalProducts = categoryList.reduce(
    (total, category) => total + (Number(category.productCount) || 0),
    0,
  );

  const activeCount = categoryList.filter(
    (category) => category.isActive,
  ).length;

  const openCreateModal = () => {
    setEditingCategory(null);
    setError("");
    setModalVisible(true);
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setError("");
    setMenuCategory(null);
    setModalVisible(true);
  };

  const handleSave = ({
    name,
    description,
    color,
    parentCategoryId,
  }: {
    name: string;
    description: string;
    color: string;
    parentCategoryId?: string;
  }) => {
    if (!name.trim()) {
      setError("Category name is required");
      return;
    }

    const data = {
      name: name.trim(),
      description: description.trim(),
      color,
      parentCategoryId,
    };

    if (editingCategory) {
      onEditCategory(editingCategory, data);
    } else {
      crateCategory(data);
    }

    setModalVisible(false);
  };

  const confirmDelete = (category: Category) => {
    setMenuCategory(null);

    if (category.productCount && category.productCount > 0) {
      Alert.alert(
        "Cannot Delete Category",
        `This category contains ${category.productCount} products. Move or reassign those products before deleting it.`,
      );
      return;
    }

    Alert.alert(
      "Delete Category",
      `Are you sure you want to delete "${category.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDeleteCategory(category),
        },
      ],
    );
  };

  const onEditCategory = async (editingCategory: Category, data: any) => {
    const response = await editCategory(editingCategory._id, data);
    if(response.success) {
      notify.success(`${editingCategory.name} updated successfully.`);
    }else {
      notify.error(response.message || "Something wrong, please try again.");
    }
  };

  const onDeleteCategory = async (category: Category) => {
    const response = await removeCategory(category._id);
    if (response.success) {
      notify.success(`${category.name} deleted successfully.`);
    } else {
      notify.error(response.message || "Something wrong, please try again.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FFF]">
      {/* Header */}
      <AppHeader
        title="Categories"
        subtitle="Organize your store products"
        showBack
        rightElement={
          <Pressable
            onPress={openCreateModal}
            className="bg-primary-600 rounded-xl px-3 py-2.5 flex-row items-center"
          >
            <Plus size={18} color="#FFFFFF" />
            <Text className="text-white text-sm font-bold ml-1">Add</Text>
          </Pressable>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        {/* Summary */}
        <View className="mb-5 p-5  bg-primary-700 rounded-2xl">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-medium text-primary-100">
                Total Categories
              </Text>
              <Text className="mt-2 text-3xl font-extrabold text-white">
                {categoryList.length}
              </Text>
            </View>

            <View className="h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Folder size={30} color="#FFF" />
            </View>
          </View>
          <View className="flex-row gap-3 mt-5">
            <View className="flex-1 bg-white/10 rounded-2xl p-4">
              <View className="flex-row gap-2 items-center">
                <Package size={16} color="#FFFFFF" />
                <Text className="text-primary-100 text-xs">Total Products</Text>
              </View>
              <Text className="text-white text-2xl font-extrabold mt-2">
                {totalProducts}
              </Text>
            </View>

            <View className="flex-1 bg-white/10 rounded-2xl p-4">
              <View className="flex-row gap-2 items-center">
                <Check size={16} color="#FFF" />
                <Text className="text-primary-100 text-xs">Active</Text>
              </View>
              <Text className="text-white text-2xl font-extrabold mt-2">
                {activeCount}
              </Text>
            </View>
          </View>
        </View>

        {/* Search */}
        <View className="flex-row items-center bg-white border border-gray-100 rounded-xl px-4 mb-4">
          <Search size={19} color="#9CA3AF" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search categories..."
            placeholderTextColor="#9CA3AF"
            className="flex-1 py-3.5 ml-2 text-gray-900 text-sm"
          />
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-5"
        >
          {(["All", "Active", "Inactive"] as const).map((item) => (
            <Pressable
              key={item}
              onPress={() => setFilter(item)}
              className={`px-4 py-2.5 rounded-full mr-2 ${
                filter === item
                  ? "bg-primary-600"
                  : "bg-white border border-gray-200"
              }`}
            >
              <Text
                className={`text-xs font-semibold ${
                  filter === item ? "text-white" : "text-gray-600"
                }`}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Category List */}
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-gray-900 font-bold text-base">
            Your Categories
          </Text>
          <Text className="text-gray-400 text-xs">
            {filteredCategories?.length} categories
          </Text>
        </View>

        {isLoading ? (
          <Loader visible={isLoading} message="Loading Categories..." />
        ) : filteredCategories?.length === 0 ? (
          <View className="bg-white rounded-2xl p-8 items-center border border-gray-100">
            <Folder size={40} color="#9CA3AF" />
            <Text className="text-gray-900 font-bold mt-4">
              No categories found
            </Text>
            <Text className="text-gray-400 text-xs text-center mt-2">
              Create a category to organize your products.
            </Text>
            <Pressable
              onPress={openCreateModal}
              className="bg-primary-600 px-5 py-3 rounded-xl mt-5"
            >
              <Text className="text-white font-bold">Create Category</Text>
            </Pressable>
          </View>
        ) : (
          filteredCategories?.map((category) => (
            <View
              key={category._id}
              className="bg-white rounded-2xl p-4 border border-gray-100 mb-3"
            >
              <View className="flex-row items-center">
                <View
                  className="w-12 h-12 rounded-xl items-center justify-center"
                  style={{
                    backgroundColor: `${category.color}15`,
                  }}
                >
                  <Folder size={23} color={category.color} />
                </View>

                <View className="flex-1 ml-3">
                  <Text className="text-gray-900 font-bold text-sm">
                    {category.name}
                  </Text>
                  <Text className="text-gray-400 text-xs mt-1">
                    {category.productCount} products
                  </Text>
                </View>

                <Pressable
                  onPress={() => setMenuCategory(category)}
                  className="w-9 h-9 items-center justify-center"
                >
                  <MoreVertical size={20} color="#9CA3AF" />
                </Pressable>
              </View>

              {category.description ? (
                <Text className="text-gray-500 text-xs mt-3">
                  {category.description}
                </Text>
              ) : null}

              <View className="border-t border-gray-100 mt-4 pt-3 flex-row items-center justify-between">
                <View
                  className={`px-3 py-1.5 rounded-full ${
                    category.isActive ? "bg-[#E5F8EF]" : "bg-gray-100"
                  }`}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      category.isActive ? "text-[#047857]" : "text-gray-500"
                    }`}
                  >
                    {category.isActive ? "Active" : "Inactive"}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <Text className="text-gray-400 text-xs mr-2">
                    {category.isActive ? "Enabled" : "Disabled"}
                  </Text>

                  <Switch
                    value={category.isActive}
                    onValueChange={(value) => {}}
                    trackColor={{
                      false: "#D1D5DB",
                      true: "#93C5FD",
                    }}
                    thumbColor={category.isActive ? "#2563EB" : "#F9FAFB"}
                  />
                </View>
              </View>

              {menuCategory?._id === category._id && (
                <View className="absolute right-3 top-14 bg-white border border-gray-100 rounded-xl p-2 z-10 shadow-lg">
                  <Pressable
                    onPress={() => openEditModal(category)}
                    className="flex-row items-center px-3 py-2"
                  >
                    <Edit3 size={16} color="#374151" />
                    <Text className="text-gray-700 text-sm ml-2">Edit</Text>
                  </Pressable>

                  <Pressable
                    onPress={() => confirmDelete(category)}
                    className="flex-row items-center px-3 py-2"
                  >
                    <Trash2 size={16} color="#DC2626" />
                    <Text className="text-red-600 text-sm ml-2">Delete</Text>
                  </Pressable>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>

      {/* Create / Edit Category Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 bg-black/40 justify-end">
          <CategoryForm
            categories={categories || []}
            setModalVisible={setModalVisible}
            handleSave={handleSave}
            setError={setError}
            error={error || ""}
            editingCategory
            category={editingCategory}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}
