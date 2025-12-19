import { createContext } from "react";
import { doctors } from "../assets/assets";

export const AppContext = createContext();
// take note
const AppContextProvider = (props)=> {

    const currentSymbol = '$'

    const values = {
        doctors, 
        currentSymbol
    }

    return (
        <AppContext.Provider value={values}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider;