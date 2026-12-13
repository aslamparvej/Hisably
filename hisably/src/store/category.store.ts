import { create } from "zustand";

import { Category, CategoryPayload } from "@/types/category.types";
import {
  createCategory,
  getCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} from "@/services/api/category.api";

interface CategoryState {
  categories: Category[] | [];
  isLoading: boolean;
  error: string | null;

  crateCategory: (payload: CategoryPayload) => void;
  loadCategory: (categoryId: string) => void;
  loadCategories: () => void;
  editCategory: (
    categoryId: string,
    payload: any,
  ) => Promise<{ success: boolean; message?: string }>;
  removeCategory: (
    categoryId: string,
  ) => Promise<{ success: boolean; message?: string }>;
  setError: (error: string | null) => void;
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: [],
  isLoading: false,
  error: null,

  crateCategory: async (payload) => {
    set({ error: null, isLoading: true });
    try {
      const response = await createCategory(payload);
      set((state) => ({
        categories: [...(state.categories || []), response.data],
      }));
    } catch (e: any) {
      set({ error: e.message });
    } finally {
      set({ isLoading: false });
    }
  },
  loadCategory: async (categoryId) => {
    set({ error: null, isLoading: true });
    try {
      const response = await getCategory(categoryId);
      set((state) => ({
        categories: [...(state.categories || []), response.data],
      }));
    } catch (e: any) {
      set({ error: e.message });
    } finally {
      set({ isLoading: false });
    }
  },
  loadCategories: async () => {
    set({ error: null, isLoading: true });
    try {
      const response = await getCategories();
      set({ categories: response.data });
    } catch (e: any) {
      set({ error: e.message });
    } finally {
      set({ isLoading: false });
    }
  },
  editCategory: async (categoryId, payload) => {
    set({ isLoading: false, error: null });
    try {
      const response = await updateCategory(categoryId, payload);
      if (response.success) {
        const updated = response.data;
        set((state) => ({
          categories: state.categories.map((category) =>
            category._id === categoryId
              ? { ...category, ...updated }
              : category,
          ),
        }));

        return {
          success: true,
          message: "",
        };
      }
      set({
        error:
          response?.data?.message || "Something is wrong, please try again",
      });
      return {
        success: false,
        message:
          response?.data?.message || "Something is wrong, please try again",
      };
    } catch (error: any) {
      set({
        error: error.response?.data?.message || "Failed to update category",
      });
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Something is wrong, please try again",
      };
    } finally {
      set({ isLoading: false });
    }
  },
  removeCategory: async (categoryId) => {
    set({ isLoading: false, error: null });
    try {
      const response = await deleteCategory(categoryId);
      if (response.success) {
        set((state) => ({
          categories: state.categories.filter(
            (category) => category._id !== categoryId,
          ),
        }));
        return {
          success: true,
          message: "",
        };
      }
      set({
        error:
          response?.data?.message || "Something is wrong, please try again",
      });
      return {
        success: false,
        message:
          response?.data?.message || "Something is wrong, please try again",
      };
    } catch (error: any) {
      set({
        error: error.response?.data?.message || "Failed to delete category",
      });
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Something is wrong, please try again",
      };
    } finally {
      set({ isLoading: false });
    }
  },
  setError: (error) => set({ error }),
}));
