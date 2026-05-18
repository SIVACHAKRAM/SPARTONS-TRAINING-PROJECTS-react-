import { useState, useMemo, useEffect, useRef } from "react";
import USERS from "./data";
import { UserContext } from "./UserContext";
import UserList from "./UserList";
import UserDetails from "./UserDetails";


export interface User {
  name: string;
  email: string;
  phone: string;
}

function UserDashboard() {
  const [search, setSearch] = useState<string>(() => {
    return localStorage.getItem("search") || "";
  });

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const previousSearch = useRef<string>("");


  useEffect(() => {
    previousSearch.current = search;
  }, [search]);

   useEffect(() => {
    localStorage.setItem("search", search);
  }, [search]);


  const filteredUsers = useMemo<User[]>(() => {
    return USERS.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <UserContext.Provider value={{ selectedUser, setSelectedUser }}>
      <h2>User Dashboard</h2>
      <p>Previous Search: {previousSearch.current}</p>

      <input
        placeholder="Search user by name "
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <UserList users={filteredUsers} />

      <UserDetails />
    </UserContext.Provider>
  );
}
export default UserDashboard;

