export interface I_UserReference {
    id: string
    first_name: string
    last_name: string | null
    photo_url: string | null
}

export interface I_PointOfContacts {
    id: string
    user_id: string
    description: string
    is_archived: boolean

    created_by: string
    created_at: Date
    creator: I_UserReference

    modified_by: string
    modified_at: Date
    modifier: I_UserReference
}
