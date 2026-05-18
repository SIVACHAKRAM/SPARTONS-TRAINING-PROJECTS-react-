import './PageStyles.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router'; 

interface User{
  id:number;
  name:string;
  userName:string;
  email:string;
}
const Users = () => {
 // const users = [
    // { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    // { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    // { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor' },
    // { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User' },
  //];

  const[users, setUsers] = useState<User[] >([]);
  const [loading , setLoading] = useState(true);
  const [error, setError] = useState("");

   const navigate = useNavigate();
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch users");
        setLoading(false);
      });
  }, []);
  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  // return (
  //   <div className="page-container">
  //     <h2>Users Management</h2>
  //     <div className="content-section">
  //       <div className="table-header">
  //         <h3>All Users</h3>
  //         <button className="primary-btn">Add User</button>
  //       </div>
  //       <table className="data-table">
  //         <thead>
  //           <tr>
  //             <th>ID</th>
  //             <th>Name</th>
  //             <th>Email</th>
  //             <th>Role</th>
  //             <th>Actions</th>
  //           </tr>
  //         </thead>
  //         <tbody>
  //           {users.map((user) => (
  //             <tr key={user.id}>
  //               <td>{user.id}</td>
  //               <td>{user.name}</td>
  //               <td>{user.email}</td>
  //               <td><span className="badge">{user.role}</span></td>
  //               <td>
  //                 <button className="action-btn">Edit</button>
  //                 <button className="action-btn danger">Delete</button>
  //               </td>
  //             </tr>
  //           ))}
  //         </tbody>
  //       </table>
  //     </div>
  //   </div>
  // );

  return (
    <div className="users-grid">
      {users.map((user) => (
        <div
          key={user.id}
          className="user-card"
          onClick={() => navigate(`/users/${user.id}`)}
        >
          <h3>{user.name}</h3>
          <p>@{user.username}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};
export default Users;
