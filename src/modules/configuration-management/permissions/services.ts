import { API_KEYS } from "@/constants/keys-api";
import { apiFetch } from "@/services/api-fetch";

export const getPermissionAll = async () => {
    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.PERMISSION.TITLE}`, {
        method: 'GET',
    })

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.mesage);
    }

    return responseJSON?.data
}