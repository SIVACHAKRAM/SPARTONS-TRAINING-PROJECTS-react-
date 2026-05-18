import { useNavigate } from "react-router-dom";

function NotFound(){
    const navigate = useNavigate();

    return(
        <>
          <h1>404 Page Not Found</h1>
          <button onClick={()=>navigate("/")}>Go Back</button>
        </>
    )
};

export default NotFound;