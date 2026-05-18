type PersonListProps ={
    interests:{
        interest:string
    }[]
}
export const PersonList =(props:PersonListProps)=>{

    return(
        <div className="PersonInterestClass">
            {props.interests.map(s=>{
                return(
                    <p> Your Interest are:
                        {s.interest}
                    </p>
                )
         })}
        </div>
    )
}