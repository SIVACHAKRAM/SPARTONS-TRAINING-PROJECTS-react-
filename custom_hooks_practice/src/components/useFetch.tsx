import { useState , useEffect  } from "react";

export function useFetch<T>(url:string){

    const [data , setData] = useState <T | null > (null);
    const [loading , setLoading] = useState(true);
    const [error , setError] = useState<string | null > (null);




useEffect(()=>{
   
   let active = true;

    async function fetchData(){
        try{
            setLoading(true);
            const res = await fetch (url);
            if(!res.ok) throw new Error ("Failed to fetch");

            const result: T = await res.json();
            if(active){
             setData (result);
        }
    }
        catch (err:any){
           if(active){
             setError (err.message);
        }
    }
        finally {
            if(active){
            setLoading(false);
        }
    }
}

    fetchData();
    
    return () =>{
        active = false;
    };
} , [url]);

return {data , loading , error};
}