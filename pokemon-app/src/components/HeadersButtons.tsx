type HeaderButtonsProps = {
    setPage : (page:"signin" | "signup")=> void;
}

function HeaderButtons({setPage}:HeaderButtonsProps){
    return (
        <div className="buttons">
            < button className="signinButton" type="button" onClick={()=>setPage("signin")}>
            Sign in </button>
            <button className="signupButton" type="button" onClick={()=> setPage("signup")}>
            Sign Up </button>
        </div>
    );
}

export default HeaderButtons;