type GreetProps ={
  name:string  
  messageCount?:number
  isLoggedIn:boolean
}
export const Greet = (props:GreetProps)=>{
   return(
    <div>
        <h2>
        {
            props.isLoggedIn ? ` Welcome ${props.name} ! This is Your First Project on React TS & U having ${props.messageCount} messages`:'welcome Guest'
        }
         </h2>
        
    </div>
   ) 
}