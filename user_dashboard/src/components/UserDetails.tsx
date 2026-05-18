import { useContext } from "react";
import { UserContext } from "./UserContext";

function UserDetails() {
  const { selectedUser } = useContext(UserContext);
  
  if (!selectedUser)
    return <p>Select a user to view details.</p>;

  
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>User Details</h3>
      <p>Name: {selectedUser.name}</p>
      <p>Email: {selectedUser.email}</p>
      <p>Phone: {selectedUser.phone}</p>
    </div>
  );
}

export default UserDetails;
