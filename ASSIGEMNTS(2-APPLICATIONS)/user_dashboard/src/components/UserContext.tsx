import { createContext } from "react";
import type { User } from "./UserDashboardHandle";

export interface UserContextType {
  selectedUser: User | null;
  setSelectedUser: (u: User | null) => void;
}

export const UserContext = createContext<UserContextType>({
  selectedUser: null,
  setSelectedUser: () => {},
});