// import React, { createContext, useContext, useState } from "react";

// type User = {
//   id: string;
//   email: string;
// };

// type AuthContextType = {
//   user: User | null;
//   login: (email: string, password: string) => Promise<void>;
//   register: (email: string, password: string) => Promise<void>;
//   logout: () => void;
// };

// const AuthContext = createContext<AuthContextType>(null as any);

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);

//   const login = async (email: string, password: string) => {
//     // mock 登录
//     await new Promise((r) => setTimeout(r, 500));
//     setUser({ id: "1", email });
//   };

//   const register = async (email: string, password: string) => {
//     // mock 注册
//     await new Promise((r) => setTimeout(r, 500));
//     setUser({ id: "1", email });
//   };

//   const logout = () => setUser(null);

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);
