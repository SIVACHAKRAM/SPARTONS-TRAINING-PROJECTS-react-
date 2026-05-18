import { useState } from "react";
import { UserContext } from "./context/UserContext";
import Profile from "./components/Profile";
import Welcome from "./components/Welcome";
import ReactMemoParent from "./components/ReactMemo";
import Parent from "./components/UseCallBackExample";
function App(){
  const [user , setUser] = useState("Guest");
  return (
    <div>
        <UserContext.Provider value={{user, setUser}}>
            <Profile/>
            <Welcome/>
        </UserContext.Provider>
            <ReactMemoParent/>
            <Parent/>
            
    </div>
  );
}
export default App;