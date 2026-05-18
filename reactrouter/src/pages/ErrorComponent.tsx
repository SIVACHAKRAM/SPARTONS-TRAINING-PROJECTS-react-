import { useNavigate } from "react-router";

function ErrorComponent (){
    const navigate = useNavigate();
    return(
        <div>
        <h1>404 Not Found </h1>
        <button onClick={()=> navigate("/")}>Go Back</button>
        </div>  
    )
};

export default ErrorComponent;