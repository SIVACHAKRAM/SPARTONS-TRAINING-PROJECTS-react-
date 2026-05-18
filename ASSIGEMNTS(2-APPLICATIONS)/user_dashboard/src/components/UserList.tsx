import { useContext } from "react";
import  type { User } from "./UserDashboardHandle";
import { UserContext } from "./UserContext";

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
