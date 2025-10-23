import { createContext } from "react";
import Child from "./Child";

export const ThemeContext = createContext();

export default function Parent(){
    return(
        <ThemeContext.Provider value={"ihsan"}>
            <Child/>
        </ThemeContext.Provider>
    )
}



