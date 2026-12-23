
import { apiFetch } from "@/services/api-fetch";
import { I_PolicyMemosAndGuidelines } from "./types";
import { API_KEYS } from "@/constants/keys-api";

export const createPolicyMemosGuidelines = async (
    data: Omit<I_PolicyMemosAndGuidelines, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>
) => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POLICY_MEMOS_AND_GUIDELINES.TITLE}`,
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

export const updatePolicyMemosGuidelines = async (
    id: string,
    data: Omit<I_PolicyMemosAndGuidelines, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>
) => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POLICY_MEMOS_AND_GUIDELINES.TITLE}/${id}`,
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

export const deletePolicyMemosGuidelines = async (id: string) => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POLICY_MEMOS_AND_GUIDELINES.TITLE}/${id}`,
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

export const fetchPolicyMemosGuidelinesOne = async (id: string) => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POLICY_MEMOS_AND_GUIDELINES.TITLE}/${id}`,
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

export const fetchPolicyMemosGuidelinesAll = async () => {
    const response: any = await apiFetch(
        `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.POLICY_MEMOS_AND_GUIDELINES.TITLE}`,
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
