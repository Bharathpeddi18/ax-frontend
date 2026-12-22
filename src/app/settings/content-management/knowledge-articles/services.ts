import { apiFetch } from "@/services/api-fetch";
import { I_KnowledgeArticles } from "./types";
import { API_KEYS } from "@/constants/keys-api";

export const createKnowledgeArticles = async (data:Omit<I_KnowledgeArticles, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>) => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.KNOWLEDGE_ARTICLES.TITLE}`,
        {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        }
    )

    const responseJSON = await response.json()

    if (!response.ok) {
        console.log(responseJSON?.message);
    }

    return responseJSON?.message
}

export const updateKnowledgeArticles = async (id:string, data: Omit<I_KnowledgeArticles, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>) => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.KNOWLEDGE_ARTICLES.TITLE}/${id}`,
        {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        }
    )

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON?.message
}

export const deleteKnowledgeArticles = async (id:string) => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.KNOWLEDGE_ARTICLES.TITLE}/${id}`,
        {
            method: 'DELETE',
        }
    );

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON?.message
}

export const fetchKnowledgeArticlesOne = async (id:number) => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.KNOWLEDGE_ARTICLES.TITLE}/${id}`,
        {
            method: 'GET',
        });

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}

export const fetchKnowledgeArticlesAll = async () => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.KNOWLEDGE_ARTICLES.TITLE}`,
        {
            method: 'GET',
        });

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}