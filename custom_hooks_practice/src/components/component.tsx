import { useFetch } from "./useFetch";

type User = {
    id: number;
    name:string;
};

function UserList(){
const {data , loading , error} = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");


if(loading) return <p> Loading ...</p>;

if(error) return <p> Error :{error}</p>;

return(
    <ul>
        {data?.map(user => (
            <li key = {user.id}>{user.name}</li>
        ))}
    </ul>
);
}
export default  UserList;