import { useState , useEffect } from "react";

const useFilter = (data:any[], searchKeys?: string) => {
    const[searchTerm, setSearchTerm ]  = useState<string>("");
    const [filteredData , setFilteredData ] = useState(data);

    useEffect (()=>{
        let newFilteredData : any[] = [];
        data.forEach((item)=>{
                if(typeof item === 'string'){
                    if(item.toLowerCase().includes(searchTerm.toLowerCase())){
                        newFilteredData.push(item);
                    }
                }

                else if (typeof item === "object" ) {
                    if(searchKeys && item[searchKeys]?.toLowerCase().includes(searchTerm.toLowerCase())){
                        newFilteredData.push(item);
                    }
                }
        });
            setFilteredData(newFilteredData);
    }, [searchTerm]);

        return {searchTerm, setSearchTerm, filteredData};  
        
    }
    export default useFilter;