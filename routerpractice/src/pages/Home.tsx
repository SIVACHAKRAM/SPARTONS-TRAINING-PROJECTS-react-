import {NavLink} from "react-router-dom";

function Home(){
    return(
        <>
         <h1>HOME PAGE</h1>
         <NavLink to="/login"> GO TO LOGIN </NavLink>
        </>
    );
}
export default Home;