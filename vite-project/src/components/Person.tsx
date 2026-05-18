type PersonProps ={
  named:{
    first:string
    last:string
   
  }  []
}
export const Person=(props:PersonProps)=>{
    return(
      <div className="PersonClass">
        {props.named.map(s=>{
          return(
            <p>Thank you
            {s.first}
            {s.last}
            </p>
        )

        })}
        </div>
    )
}