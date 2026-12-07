import { apiFetch } from "@/services/api-fetch";
import { I_LoginForm } from "./types";

const BACKEND_URL =process.env.NEXT_PUBLIC_BACKEND_API_URL

export const serviceUserLogin = async (data: I_LoginForm) => {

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