// import { useState } from 'react'
// import { NameInput } from './components/NameInput'
// import { AgeInput } from './components/AgeInput'
// import { InterestInput } from './components/InterestInput'
// import './App.css'

// function App() {

//   const [name, setName] = useState<{name: string}>({
//     name: ""
//   })

//   const [age, setAge] = useState<{age: string}>({
//     age: ""
//   })

//   const [interest, setInterest]= useState<{interest: string}>({
//     interest:""
//   })

//   const [person, setPerson] = useState<{name:string,age:string,interest:string}[]
//   >([]);

//   const handleSubmit = () =>{
//     setPerson([...person, {name: name.name, age: age.age, interest: interest.interest}]);

//     setName({name: ""});
//     setAge({age: ""});
//     setInterest({interest: ""});  
//   };
    


//   return (
//     <>
//       <div className="card">
//         <input type = "text" placeholder='EnterName'
//         value={name.name}
//         onChange={(e)=>{
//           setName({...name, name: e.target.value})
//         }}
//         />
//         <input type = "text"  placeholder='Enter Age'
//         value={age.age}
//         onChange={(e)=>{
//           setAge({...age, age: e.target.value})
//         }}
//         />
//         <input type = "text" placeholder='Enter Interests'
//         value={interest.interest}
//         onChange={(e)=>{
//           setInterest({...interest,interest:e.target.value})
//         }}
//       />
//         <button type='button' onClick={() => {
//           handleSubmit();}}
//         > Submit</button>
//       </div>

//       <div>
//        <h3>Person Details:</h3>
//        {person.map((p,index) => (
//         <div key={index}>
//           <p>Name: {p.name}</p>
//           <p>Age: {p.age}</p>
//           <p>Interest: {p.interest}</p>
//           <hr />
//         </div>  
//        ))}
//       </div>
//     </>
//   )
// }

// export default App
import { useState } from 'react'
import  NameInput  from './components/NameInput'
import  AgeInput  from './components/AgeInput'
import  {InterestInput}  from './components/InterestInput'
import './App.css'

function App() {

  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<number>(0);
  const [interest, setInterest] = useState("");

  const [person, setPerson] = useState<
    { name: string; age: number; interest: string }[]
  >([]);

  const handleSubmit = () => {
    setPerson([
      ...person,
      {
        name: name,
        age: age,
        interest: interest
      }
    ]);

    // clear fields
    setName("");
    setAge(0);
    setInterest("");
  };

  return (
    <>
      <div className="card">

        <NameInput name={name} setName={setName} />
        <AgeInput age={age} setAge={setAge} />
        <InterestInput interest={interest} setInterest={setInterest} />

        <button type="button" onClick={handleSubmit}>
          Submit
        </button>
      </div>

      <h2>People List</h2>
      {person.map((p, index) => (
        <div key={index}>
          <p>Name: {p.name}</p>
          <p>Age: {p.age}</p>
          <p>Interest: {p.interest}</p>
          <hr />
        </div>
      ))}
    </>
  )
}

export default App
