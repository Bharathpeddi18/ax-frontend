import { apiFetch } from "@/services/api-fetch";
import { I_QuickLinks } from "./types";
import { API_KEYS } from "@/constants/keys-api";

export const createQuickLinks = async (
    data: Omit<I_QuickLinks, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>
) => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUICK_LINKS.TITLE}`,
        {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        }
    );

    const responseJSON = await response.json();

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON?.message;
};

export const updateQuickLinks = async (
    id: string,
    data: Omit<I_QuickLinks, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>
) => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUICK_LINKS.TITLE}/${id}`,
        {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        }
    );

    const responseJSON = await response.json();

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON?.message;
};

export const deleteQuickLinks = async (id: string) => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUICK_LINKS.TITLE}/${id}`,
        {
            method: 'DELETE',
        }
    );

    const responseJSON = await response.json();

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON?.message;
};

export const fetchQuickLinksOne = async (id: string) => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUICK_LINKS.TITLE}/${id}`,
        {
            method: 'GET',
        }
    );

    const responseJSON = await response.json();

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data;
};

export const fetchQuickLinksAll = async () => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUICK_LINKS.TITLE}`,
        {
            method: 'GET',
        }
    );

    const responseJSON = await response.json();

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data;
};