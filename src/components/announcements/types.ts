import { I_userDetails } from "@/modules/user-management/users/types"


export interface I_Announcements {
    id: string
    title: string
    description: string
    expiry_date: Date
    is_archived: boolean
    created_by: string
    created_at: Date
    creator: I_userDetails

    modified_by: string
    modified_at: Date
    modifier: I_userDetails
}