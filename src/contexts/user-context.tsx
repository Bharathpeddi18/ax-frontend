import { apiFetch } from "@/services/api-fetch";
import { createContext, Dispatch, SetStateAction, useEffect, useState } from "react";

interface I_userDetails {
    id: string
    first_name: string
    last_name: string
    gender: string
    email: string
    mobile_number: string 
    photo_url: string|null
    is_active:  boolean,
    is_archived: boolean,
    created_at: Date,
    modified_at: Date,
    created_by: string,
    modified_by: string
}

interface UserContextValue {
    userData: I_userDetails | null;
    setUserData: Dispatch<SetStateAction<I_userDetails | null>>;
}

export const userContext = createContext<UserContextValue>({
    userData: null,
    setUserData: () => {},
})

export const UserContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [userData, setUserData] = useState<any>(null)

    useEffect(() => {
        const fetchCurrentUser = async () => {
            const response = await apiFetch("/auth/me", { method: "GET" })
            const responseJSON = await response.json()

            if (!responseJSON?.success) {
                setUserData(null);
            } else {
                setUserData(responseJSON.data);
            }
        }

        fetchCurrentUser();
    }, []);

    return (
        <userContext.Provider value={{ userData, setUserData }}>
            {children}
        </userContext.Provider>
    )
}
