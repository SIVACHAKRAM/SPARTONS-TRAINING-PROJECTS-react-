import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeComponent() {
    const ThemeCtx = useContext(ThemeContext);
    if(!ThemeCtx) return null;
    

    return(
        <header>
            <h2>Theme:{ThemeCtx.theme}/</h2>
            <button onClick={ThemeCtx.toggleTheme}>Toggle Theme</button>
        </header>
    );
}

export default ThemeComponent;