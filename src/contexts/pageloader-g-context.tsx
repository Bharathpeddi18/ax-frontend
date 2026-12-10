import { Children, createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from "react";

interface I_pageLoaderContext{
    isLoadingG: boolean,
    setIsLoadingG: Dispatch<SetStateAction<boolean>>
}
export const pageLoaderGContext = createContext<I_pageLoaderContext>({
    isLoadingG: false,
    setIsLoadingG: () => {}
})

export const PageLoaderGContextProvider = ({ children }: { children: ReactNode }) => {
    const [isLoadingG, setIsLoadingG] = useState(false)

    return(
        <pageLoaderGContext.Provider value={{isLoadingG, setIsLoadingG}}>
            {children}
        </pageLoaderGContext.Provider>
    )
}