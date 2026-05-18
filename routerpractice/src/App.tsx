import { Routes , Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";  
import Users from "./pages/User";
import UserDetails from "./pages/UserDetails";

function App(){
  return(
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
     
      <Route path ="/users" element={<Users/>}/>
      <Route path ="/users/:id" element={<UserDetails/>}/>

       <Route path="*" element={<NotFound/>}></Route>
    </Routes>
  );
}

export default App;
