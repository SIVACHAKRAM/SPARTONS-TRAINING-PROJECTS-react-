import { useContext } from "react";
import { UserContext } from "./UserContext";

export interface User {
  name: string;
  email: string;
  phone: string;
}

interface Props {
  users: User[];
}


function UserList({ users }: Props) {
  const { setSelectedUser } = useContext(UserContext);

  if (!users || users.length === 0)
    return <p>No users found.</p>;

  return (
    <ul>
      {users.map((u) => (
        <li
          onClick={() => setSelectedUser(u)}>
          {u.name}
        </li>
      ))}
    </ul>
  );
}

export default UserList;
