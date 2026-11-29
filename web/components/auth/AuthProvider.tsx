"use client";

import { useEffect, useState } from "react";

import { me } from "@/services/api/auth.api";
import { useAuthStore } from "@/store/auth.store";
import { getToken } from "@/services/storage.service";

import Loader from "../common/Loader";

interface Props {
  children: React.ReactNode;
}

export default function AuthProvider({ children }: Props) {
  const [loading, setLoading] = useState(true);

  const { saveLogin, logout } = useAuthStore();

  useEffect(() => {
    const initialize = async () => {
      try {
        const accessToken = getToken();

        if (!accessToken) {
          setLoading(false);
          return;
        }

        const response = await me(accessToken);
        if (!response.success) {
          logout();
          return;
        }

        saveLogin(response.data.user, accessToken);
      } catch (error) {
        console.error("Error during authentication:", error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, [saveLogin, logout]);

  if (loading) {
    return <Loader />;
  }

  return children;
}
