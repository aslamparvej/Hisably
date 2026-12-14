import { create } from "zustand";

import { StoreData } from "../types/store.types";
import { getStore } from "../services/api/store.api";

interface StoreState {
  store: StoreData | null;
  isLoading: boolean;
  error: string | null;

  loadStore: (storeId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
}

export const useStoreStore = create<StoreState>((set) => ({
  store: null,
  isLoading: false,
  error: null,

  loadStore: async (storeId) => {
    set({ error: null, isLoading: true });
    try {
      const response = await getStore(storeId);
      set({ store: response.data });
    } catch (e: any) {
      set({ error: e });
    } finally {
      set({ isLoading: false });
    }
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },
  setError: (e) => {
    set({ error: e });
  },
}));