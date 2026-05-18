
import { useState } from 'react';
import './App.css'
import Login from   "./components/Login";
import Pokemon from "./components/Pokemon";

function App() {
  const [isLoggedIn, setIsLoggedIn] =useState<boolean>(false);
  return (
    <>
      <div className='MainDiv'>
        {isLoggedIn? (
          <Pokemon/>
        ):(
          <Login setIsLoggedIn={setIsLoggedIn}/>
          
        )}
        
      </div>
    </>
  );
}

export default App
