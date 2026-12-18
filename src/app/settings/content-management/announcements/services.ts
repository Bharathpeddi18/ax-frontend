import { apiFetch } from "@/services/api-fetch";
import { I_Announcement } from "./types";

export const createAnnouncement = async (data:Omit<I_Announcement, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>) => {
    const response:any = await apiFetch('/content-management/announcements',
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

export const updateAnnouncement = async (announcementId:string, data: Omit<I_Announcement, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>) => {
    const response:any  = await apiFetch(`/content-management/announcements/${announcementId}`,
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

export const deleteAnnouncements = async (id:string) => {
    const response:any = await apiFetch(`/content-management/announcements/${id}`,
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

export const fetchOneAnnouncement = async (id:number) => {
    const response:any = await apiFetch(`/content-management/announcements/${id}`,
        {
            method: 'GET',
        });

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}

export const fetchAllAnnouncements = async () => {
    const response:any = await apiFetch('/content-management/announcements',
        {
            method: 'GET',
        });

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}