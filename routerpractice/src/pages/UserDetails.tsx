import { useNavigate , useParams } from "react-router-dom";

const users =[
    {id:1, name:"Siva" , role:"DEVELOPER"},
    {id:2, name:"Geetha", role:"ADMIN"},
    {id:3, name:"Hari" , role:"TESTER"},
];

function UserDetails (){
    const {id} = useParams();
    const navigate = useNavigate();
    const user = users.find(u=> u.id === Number(id));

    if(!user){
        return <p>User Not Found</p>;
    }

    return(
        <>
         <p><b>ID:</b>{user.id}</p>
         <p><b>Name:</b>{user.name}</p>
         <p><b>Role:</b>{user.role}</p>

         <button onClick = {()=> navigate("/")}>Go Back To Home</button>
        </>
    );
}

export default UserDetails;