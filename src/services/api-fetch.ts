import { Navigate, useNavigate } from "react-router-dom";

const BACKEND_URL = import.meta.env.BACKEND_API_URL;

export const apiFetch = async (endpoint: string, options: RequestInit) => {
    const navigate = useNavigate()
    const url = `${BACKEND_URL}${endpoint}`

    let response = await fetch(url, {
        ...options,
        credentials: 'include'
    })

    if (response.status === 401) {
        const urlRegenAcToken = `${BACKEND_URL}/auth/token-access-regenerate`

        const resRegenAcToken = await fetch(urlRegenAcToken, {
            method: 'POST',
            credentials: 'include'
        }
        ).then(res => res.json())

        if (!resRegenAcToken.success) {
            navigate('/login');
            throw new Error(resRegenAcToken.message);
        }

        response = await fetch(url, {
            ...options,
            credentials: 'include'
        })
    }

    return response

}