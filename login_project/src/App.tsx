// import HeaderButtons from './components/HeaderButtons'
// import './App.css'

// function App() {
  

//   return (
//    <div className='MainDiv'>
//       <h2>PHENOM CRM</h2>
//       <div className='border'>
        
//       <h4>Sign in for Existing users</h4>
//       <div className='formClass'>
//         <form>
//           <label> Employee Email  </label><br/>
//           <input type='text'/>
//           <br/><br/>
//           <label> Employee ID  </label><br/>
//           <input type='text'/>
//           <br/><br/>
//           <label> Password </label><br/>
//           <input type= "password" className='checkboxclass'/><br/>
//           <input type="checkbox"></input>
//           <label>Show Password</label> 
//           <br></br>
//           <div className='buttonSubmit'>
//           <button className='submitbuttonclass' type="button">Submit</button>
//           </div>
//         </form>
//       </div>

       
        
//       </div>
//    </div>
//   )
// }

// export default App
import { useState } from "react";
import './App.css';
import Signin from "./components/SigninForm";
import SignupForm from "./components/SignupForm";
import HeaderButtons from "./components/HeaderButtons";

function App() {
  const [page, setPage] = useState<"signin" | "signup">("signin");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className='MainDiv'>
      {isLoggedIn ? (
        <div>
          <h1>Welcome to Phenom CRM</h1>
          <p>You have successfully logged in</p>
        </div>
      ) : (
        <>
          <h2>PHENOM CRM</h2>

          <div className='border'>
            <HeaderButtons setPage={setPage} />

            {page === "signin" && <h4>Sign in for Existing Users</h4>}
            {page === "signup" && <h4>Create a New Account</h4>}

            <div className='formClass'>
              {page === "signin" ? (
                <Signin setIsLoggedIn={setIsLoggedIn} />
              ) : (
                <SignupForm />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
