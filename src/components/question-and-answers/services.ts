import { apiFetch } from "@/services/api-fetch";
import { I_QuestionAndAnswers } from "./types";
import { API_KEYS } from "@/constants/keys-api";

export const createQuestionAndAnswers = async (data:Omit<I_QuestionAndAnswers, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>) => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUESTION_AND_ANSWERS.TITLE}`,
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

export const updateQuestionAndAnswers = async (id:string, data: Omit<I_QuestionAndAnswers, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>) => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUESTION_AND_ANSWERS.TITLE}/${id}`,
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

export const deleteQuestionAndAnswers = async (id:string) => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUESTION_AND_ANSWERS.TITLE}/${id}`,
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

export const fetchQuestionAndAnswersOne = async (id:number) => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUESTION_AND_ANSWERS.TITLE}/${id}`,
        {
            method: 'GET',
        });

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}

export const fetchQuestionAndAnswersAll = async () => {
    const response:any = await apiFetch(`/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.QUESTION_AND_ANSWERS.TITLE}`,
        {
            method: 'GET',
        });

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}