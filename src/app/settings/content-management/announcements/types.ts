export interface I_Announcement {
    id: number
    title: string
    description: string
    expiry_date: Date
    is_archived: boolean
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}