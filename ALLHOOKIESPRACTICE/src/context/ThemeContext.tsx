import { createContext , useState } from "react";

export const ThemeContext = createContext<{
    theme:string;   
    toggleTheme : ()=> void;
} | null>(null);

export function ThemeProvider ({children}:{children:React.ReactNode}){
    const [theme, setTheme] = useState("light");


    function toggleTheme (){
        setTheme(prev => (prev === "light" ? "dark" : "light"));
    }


    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}
 export default ThemeProvider;