import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Welcome(){
    const WelcomeContext = useContext(UserContext);

    if(!WelcomeContext) return null;

    return(
        <h3>Welcome</h3>
    );
}

export default Welcome;