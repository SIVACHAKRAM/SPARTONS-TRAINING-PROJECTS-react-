import './App.css'
import { Greet } from './components/Greet'
import { Person } from './components/Person'
import { PersonList } from './components/PersonList'
import { Status } from './components/Status'
import { Heading } from './components/Heading'
import { Oscar } from './components/Oscar'
function App() {
   const personName =[
    {
    
      first:'Siva Chakram .',
      last:'Togaru ',
      
    },
    {
      first:"Harish Kumar. ",
      last:"Muddada ",
      
    },
    {
      first:"Sravya .",
      last:"Nulu",
      
    }

   ]

   const interestList = [
    {
      interest:"Cricket",
    },
    {
      interest:"Coding",
    },
    {
      interest:"Dancing"
    }
   ]
 return (
    <>

      <div className='App'>
         <Greet name = "Chakram" 
         messageCount={20}
         isLoggedIn={true}
         />
   
        <Person named = {personName} />
        <PersonList interests ={interestList} />
      </div>

      <div>
        <Status status='Loading' />
        <Heading>Placeholder text </Heading>
        <Oscar>Oscar Goes to Chakram For Best Acting </Oscar>
        </div>
    </>


  )
}

export default App
