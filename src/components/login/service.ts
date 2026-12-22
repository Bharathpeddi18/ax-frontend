import { apiFetch } from "@/services/api-fetch";
import { I_LoginForm } from "./types";

export const sUserLogin = async (data: I_LoginForm) => {

    const response:any = await apiFetch('/auth/login', {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify({
            mobile_number: data.mobileNumber,
            password: data.password
        })
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}

export const sUserLogout = async () => {
    const response = await apiFetch('/auth/logout', {
        method: 'POST',
    });

    const responseJSON = await response.json();

    if (!response.ok) {
        throw new Error(responseJSON?.message || 'Logout failed');
    }

    return responseJSON;
}