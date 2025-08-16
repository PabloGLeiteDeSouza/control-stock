import AppContext from "@/contexts/app"
import React from "react"

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    return (
        <AppContext.Provider value={{ isOpen, setIsOpen }}>
            {children}
        </AppContext.Provider>
    )
}

export default AppProvider;