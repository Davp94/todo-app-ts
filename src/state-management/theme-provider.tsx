import type React from "react"
import { useState } from "react"
import { ThemeContext } from "./theme-context";

interface ThemeProviderProps {
    children: React.ReactNode
}
export const ThemeProvider = ({children}: ThemeProviderProps) => {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    const toggleTheme = () => {
        setTheme(value => value === 'light' ? 'dark' : 'light');
    }
    //TODO add style change
    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}