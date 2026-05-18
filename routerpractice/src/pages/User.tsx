import {  NavLink } from "react-router-dom";

const users = [
    {id:1,name:"Siva"},
    {id:2,name:"Geetha"},
    {id:3, name:"Hari"},
];

function Users(){
    return(
        <>
          <h1>Users List</h1>

          <ul>
             {users.map(u =>(
                <li key={u.id}>
                    <NavLink to = {`/users/${u.id}`}>
                    {u.name}
                    </NavLink>
                </li>
             ))}
          </ul>
        </>
    );
}
export default Users;