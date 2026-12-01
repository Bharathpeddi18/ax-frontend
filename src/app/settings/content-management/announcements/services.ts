import { I_Announcement } from "./types";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL

export const createAnnouncement = async (data:I_Announcement) => {
    const response:any = await fetch(`${BACKEND_URL}/content-management/announcements`,
        {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        }
    )

    if (!response.ok) {
        throw new Error(response?.message);
    }

    return response?.message
}

export const updateAnnouncement = async (announcementId:string, data: I_Announcement) => {
    const response:any  = await fetch(`${BACKEND_URL}/content-management/announcements/${announcementId}`,
        {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        }
    )

    if(!response.ok){
        throw new Error(response?.message)
    }

    return response?.message
}

export const deleteAnnouncements = async (id:string) => {
    const response:any = await fetch(`${BACKEND_URL}/content-management/announcements/${id}`,
        {
            method: 'DELETE',
        }
    );

    if (!response.ok) {
        throw new Error(response?.message);
    }

    return response?.message
}

export const fetchOneAnnouncement = async (id:string) => {
    const response:any = await fetch(`${BACKEND_URL}/content-management/announcements/${id}`);

    if (!response.ok) {
        throw new Error(response?.message);
    }

    const data: I_Announcement[] = await response.json().then((res:any) => res.data);

    return data
}

export const fetchAllAnnouncements = async () => {
    const response:any = await fetch(`${BACKEND_URL}/content-management/announcements`);

    if (!response.ok) {
        throw new Error(response?.message);
    }

    const data: I_Announcement[] = await response.json().then((res:any) => res.data);

    return data
}