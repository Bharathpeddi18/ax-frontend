import { I_userDetails } from "@/modules/user-management/users/types"
import { createContext, useState } from "react";
import type { Dispatch, SetStateAction, ReactNode } from "react";

interface UserContextValue {
    userData: I_userDetails | null
    setUserData: Dispatch<SetStateAction<I_userDetails | null>>
}

export const userContext = createContext<UserContextValue>({
    userData: null,
    setUserData: () => { },
})

export const UserContextProvider = (
    { children }: { children: ReactNode }
) => {
    const [userData, setUserData] =
        useState<I_userDetails | null>(null)

    return (
        <userContext.Provider value={{ userData, setUserData }}>
            {children}
        </userContext.Provider>
    )
}