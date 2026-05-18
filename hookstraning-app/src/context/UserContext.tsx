import { createContext } from "react";    

export interface UserContextType{
    user: string;
    setUser :(name:string) =>void;
}

export const UserContext = createContext<UserContextType | null>(null);