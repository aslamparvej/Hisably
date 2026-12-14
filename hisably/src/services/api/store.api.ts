import API from "./axios";
import { StorePayload } from "../../types/store.types";

export const createStore = async (storePayload: StorePayload) => {
  const response = await API.post("/store", storePayload);
  return response.data;
};

export const getStore = async (storeId: string) => {
  const response = await API.get(`/store/${storeId}`);
  return response.data;
}