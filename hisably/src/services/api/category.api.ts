import API from "./axios";
import { CategoryPayload } from "../../types/category.types";

export const createCategory = async (payload: CategoryPayload) => {
    const response = await API.post("/category", payload);
    return response.data;
}

export const getCategory = async (categoryId: string) => {
    const response = await API.get(`/category/${categoryId}`);
    return response.data;
}

export const getCategories = async () => {
    const response = await API.get(`/category`);
    return response.data;
}

export const updateCategory = async (categoryId: string, payload: any)=> {
    const response = await API.put(`/category/${categoryId}`, payload);
    return response.data;
}

export const deleteCategory = async (categoryId: string)=> {
    const response = await API.delete(`/category/${categoryId}`);
    return response.data;
}