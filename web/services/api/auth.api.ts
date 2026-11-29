import API from "@/lib/axios";
import { RegisterPayload, LoginPayload, AuthResponse } from "@/types/auth.types";

export const registerUser = async (data: RegisterPayload) => {
  console.log("Registering user with data:", data);
  const response = await API.post<AuthResponse>("/auth/register", data);
  return response.data;
};

export const loginUser = async (data: LoginPayload) => {
  const response = await API.post<AuthResponse>("/auth/login", data);
  return response.data;
};

export const me = async (accessToken: string) => {
  const response = await API.get<AuthResponse>("/auth/profile", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return response.data;
}