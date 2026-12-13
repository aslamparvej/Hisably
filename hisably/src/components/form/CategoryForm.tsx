import React, { useState } from "react";
import { Check, ChevronDown, X } from "lucide-react-native";
import { View, Text, Pressable, TextInput } from "react-native";

import { Category } from "@/types/category.types";
import { CATEGORY_COLORS } from "../../constant/category";


interface CategoryFormProps {
  categories: Category[];
  editingCategory?: boolean;
  category?: Category | null;
  setModalVisible: (visible: boolean) => void;
  handleSave: (category: {
    name: string;
    description: string;
    color: string;
    parentCategoryId?: string;
  }) => void;
  setError: (error: string) => void;
  error: string;
}

export default function CategoryForm({
  categories,
  editingCategory,
  category,
  setModalVisible,
  handleSave,
  setError,
  error,
}: CategoryFormProps) {
  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(category?.description || "");
  const [parentCategory, setParentCategory] = useState({
    _id: category?.parentCategory || "",
    name: "",
  });
  const [color, setColor] = useState(category?.color || CATEGORY_COLORS[0]);
  const [showParentsCategory, setShowParentsCategory] = useState(false);

  return (
    <View className="bg-white rounded-t-3xl px-5 pt-6 pb-8">
      <View className="flex-row items-center justify-between mb-5">
        <View>
          <Text className="text-gray-900 text-xl font-extrabold">
            {editingCategory ? "Edit Category" : "New Category"}
          </Text>
          <Text className="text-gray-400 text-xs mt-1">
            Enter your category information
          </Text>
        </View>

        <Pressable
          onPress={() => setModalVisible(false)}
          className="w-9 h-9 bg-gray-100 rounded-full items-center justify-center"
        >
          <X size={19} color="#374151" />
        </Pressable>
      </View>

      <Text className="text-gray-700 text-sm font-semibold mb-2">
        Category Name *
      </Text>

      <TextInput
        value={name}
        onChangeText={(value) => {
          setName(value);
          setError("");
        }}
        placeholder="e.g. Groceries"
        placeholderTextColor="#9CA3AF"
        className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 mb-2"
      />

      {error ? (
        <Text className="text-red-500 text-xs mb-3">{error}</Text>
      ) : null}

      <Text className="text-gray-700 text-sm font-semibold mb-2 mt-3">
        Description
      </Text>

      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Describe this category"
        placeholderTextColor="#9CA3AF"
        multiline
        textAlignVertical="top"
        className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 h-20 mb-5"
      />

      <Text className="text-gray-700 text-sm font-semibold mb-2 mt-3">
        Parent Category (Optional)
      </Text>
      <Pressable
        onPress={() => setShowParentsCategory(!showParentsCategory)}
        className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 flex-row items-center justify-between mb-5"
      >
        <Text>{parentCategory.name || "Select parent category"}</Text>
        <ChevronDown size={18} color="#6B7280" />
      </Pressable>
      {showParentsCategory && (
        <View className="border border-gray-200 rounded-xl mb-4 overflow-hidden">
          {categories.map((category) => (
            <Pressable
              key={category._id}
              onPress={() => {
                setShowParentsCategory(false);
                setParentCategory(category);
              }}
              className="px-4 py-3 border-b border-gray-100"
            >
              <Text className="text-gray-700">{category.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text className="text-gray-700 text-sm font-semibold mb-3">
        Category Color
      </Text>

      <View className="flex-row flex-wrap gap-3 mb-7">
        {CATEGORY_COLORS.map((item) => (
          <Pressable
            key={item}
            onPress={() => setColor(item)}
            className="w-10 h-10 rounded-full items-center justify-center"
            style={{ backgroundColor: item }}
          >
            {color === item && <Check size={20} color="#FFFFFF" />}
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={() => handleSave({ name, description, color, parentCategoryId: parentCategory._id })}
        className="bg-[#059669] rounded-2xl py-4 items-center"
      >
        <Text className="text-white font-bold text-base">
          {editingCategory ? "Save Changes" : "Create Category"}
        </Text>
      </Pressable>
    </View>
  );
}
