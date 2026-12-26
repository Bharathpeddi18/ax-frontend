import { API_KEYS } from "@/constants/keys-api"
import { apiFetch } from "@/services/api-fetch"
import { I_userDetails } from "./types"

export const createUser = async (data: I_userDetails) => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.USER.TITLE}`, {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.message
}

export const updateUser = async (id: string, data: I_userDetails) => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.USER.TITLE}/${id}`, {
        method: 'PUT',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.message
}

export const archiveUser = async (id: string, data: I_userDetails) => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.USER.TITLE}/${id}`, {
        method: 'PUT',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.message
}

export const getUserOne = async (id: string) => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.USER.TITLE}/${id}`, {
        method: 'GET',
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.data
}

export const getUserAll = async () => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.USER.TITLE}`, {
        method: 'GET',
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.data
}