import { useContext } from "react";
import { UserContext } from "../context/UserContext";   



function Profile (){
    const ProfileContext = useContext(UserContext);
 
    if(!ProfileContext) return null;

    return(
        <div>
            <h2>Profile Page</h2>
            <p>User : {ProfileContext.user}</p>

            <button onClick={()=>ProfileContext.setUser("Chakram")}>ChangeName</button>
        </div>
    );
}

export default Profile;