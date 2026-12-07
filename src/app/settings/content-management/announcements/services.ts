import { I_Announcement } from "./types";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL

export const createAnnouncement = async (data:Omit<I_Announcement, 'id'>) => {
    const response:any = await fetch(`${BACKEND_URL}/content-management/announcements`,
        {
            method: 'POST',
            credentials: 'include',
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

export const updateAnnouncement = async (announcementId:number, data: Omit<I_Announcement, 'id' | 'created_at' | 'created_by'>) => {
    const response:any  = await fetch(`${BACKEND_URL}/content-management/announcements/${announcementId}`,
        {
            method: 'PUT',
            credentials: 'include',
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

export const deleteAnnouncements = async (id:number) => {
    const response:any = await fetch(`${BACKEND_URL}/content-management/announcements/${id}`,
        {
            method: 'DELETE',
            credentials: 'include',
        }
    );

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON?.message
}

export const fetchOneAnnouncement = async (id:number) => {
    const response:any = await fetch(`${BACKEND_URL}/content-management/announcements/${id}`,
        {
            method: 'GET',
            credentials: 'include',
        });

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}

export const fetchAllAnnouncements = async () => {
    const response:any = await fetch(`${BACKEND_URL}/content-management/announcements`,
        {
            method: 'GET',
            credentials: 'include',
        });

    const responseJSON = await response.json()

    if (!response.ok) {
        throw new Error(responseJSON?.message);
    }

    return responseJSON.data
}