import { API_KEYS } from "@/constants/keys-api"
import { apiFetch } from "@/services/api-fetch"
import { I_Group } from "./types"

export const createGroup = async (data: Omit<I_Group, 'id'>) => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.GROUP.TITLE}`, {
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

export const updateGroup = async (id: string, data: Omit<I_Group, 'id'>) => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.GROUP.TITLE}/${id}`, {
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

export const deleteGroup = async (id: string) => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.GROUP.TITLE}/${id}`, {
        method: 'DELETE'
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.message
}

export const getGroupOne = async (id: string) => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.GROUP.TITLE}/${id}`, {
        method: 'GET',
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.data
}

export const getGroupAll = async () => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.GROUP.TITLE}`, {
        method: 'GET',
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.data
}