import { apiFetch } from "@/services/api-fetch";
import { I_PointOfContacts } from "./types";
import { API_KEYS } from "@/constants/keys-api";

export const createPointOfContacts = async (
    data: Omit<I_PointOfContacts, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier' | 'user'>
) => {
    const response = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POINT_OF_CONTACTS.TITLE}`,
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

export const updatePointOfContacts = async (
    id: string,
    data: Omit<I_PointOfContacts, 'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by' | 'modifier' | 'creator' | 'user'>
) => {
    const response = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POINT_OF_CONTACTS.TITLE}/${id}`,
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

export const deletePointOfContacts = async (id: string) => {
    const response = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POINT_OF_CONTACTS.TITLE}/${id}`,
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

export const fetchPointOfContactsOne = async (id: string) => {
    const response = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POINT_OF_CONTACTS.TITLE}/${id}`,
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

export const fetchPointOfContactsAll = async () => {
    const response = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POINT_OF_CONTACTS.TITLE}`,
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
