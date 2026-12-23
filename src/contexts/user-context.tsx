import { createContext, useState } from "react";
import type { Dispatch, SetStateAction, ReactNode } from "react";

interface I_userGroup {
    id: string
    title: string
    code: string
}

export interface I_userDetails {
    id: string
    first_name: string
    last_name: string | null
    gender: string
    email: string | null
    mobile_number: string
    photo_url: string | null
    is_active: boolean
    is_archived: boolean
    designation: string

    group: I_userGroup
    permissions: string[]
}

interface UserContextValue {
    userData: I_userDetails | null
    setUserData: Dispatch<SetStateAction<I_userDetails | null>>
}

export const userContext = createContext<UserContextValue>({
    userData: null,
    setUserData: () => {},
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