import { useContext } from "react"
import { ThemeContext } from "../state-management/theme-context";

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if(context === undefined){
        throw new Error('useTheme debe usarse dentro de un provider')
    }
    return context;
}