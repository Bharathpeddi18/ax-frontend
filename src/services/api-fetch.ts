const BACKEND_URL = import.meta.env.VITE_BACKEND_API_URL ?? import.meta.env.NEXT_PUBLIC_BACKEND_API_URL

export const apiFetch = async (endpoint: string, options: RequestInit) => {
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
            window.location.replace('/login');
            throw new Error(resRegenAcToken.message);
        }

        response = await fetch(url, {
            ...options,
            credentials: 'include'
        })
    }

    return response

}