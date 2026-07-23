import { storage } from "@/utils/storage";
import { create } from "zustand";

export interface User {
  id: number;
  name: string;
  email: string;
  profileImage: string;
}

interface UserStoreProps {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserStoreProps>((set) => {
  const persistedUserStr = storage.getString("user");
  const persistedToken = storage.getString("token");

  const initialUser = persistedUserStr ? JSON.parse(persistedUserStr) : null;
  const initialToken = persistedToken ?? null;

  return {
    user: initialUser,
    token: initialToken,
    login: (user, token) => {
      storage.set("user", JSON.stringify(user));
      storage.set("token", token);
      set({ user, token });
    },
    logout: () => {
      storage.remove("user");
      storage.remove("token");
      set({ user: null, token: null });
    },
  };
});
