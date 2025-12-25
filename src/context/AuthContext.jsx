"use client";

import { removeCookie, getCookie } from "@/utils/cookie";
import { useRouter } from "next/navigation";
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // برای مدیریت لودینگ اولیه
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      const token = await getCookie("token");
      setToken(token);

      if (token) {
        try {
          // به جای دیکود کردن توکن، اطلاعات را از API جدید بگیر
          const response = await fetch('/api/user/me', {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          if (response.ok) {
            const userData = await response.json();
            setUser(userData);
          } else {
            // اگر توکن نامعتبر بود، کاربر را لاگ‌اوت کن
            setUser(null);
            await removeCookie("token");
          }
        } catch (error) {
          console.error("Failed to fetch user data on load:", error);
          setUser(null);
          await removeCookie("token");
        }
      }
      
      setLoading(false); // لودینگ را تمام کن
    };

    fetchUserData();
  }, []);

  /**
   * تابع لاگین یا آپدیت اطلاعات کاربر
   * @param {string} token - توکن احراز هویت کاربر
   * @param {object|null} userData - اگر ارائه شود، اطلاعات کاربر مستقیماً آپدیت می‌شود
   */
  const login = async (token, userData = null) => {
    setToken(token);

    if (userData) {
      setUser(userData);
    } else {
      // در حالت لاگین اولیه، اطلاعات را از API بگیر
      try {
        const response = await fetch('/api/user/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        }
      } catch (error) {
        console.error("Failed to fetch user data on login:", error);
      }
    }

    if (!userData) {
      router.push("/");
    }
  };

  const logout = async () => {
    setUser(null);
    await removeCookie("token");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, token, setToken, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);