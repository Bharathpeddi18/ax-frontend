import { I_userDetails } from "@/contexts/user-context"

export interface I_QuickLinks {
    id: string
    title: string
    url: string
    is_archived: boolean

    created_by: string
    created_at: Date
    creator: I_userDetails

    modified_by: string
    modified_at: Date
    modifier: I_userDetails
}