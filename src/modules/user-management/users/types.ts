interface I_userGroup {
    id: string
    title: string
    code: string
}

export interface I_userDetails {
    id: string
    first_name: string
    last_name: string | null
    gender: string
    email: string | null
    mobile_number: string
    photo_url: string | null
    is_active: boolean
    is_archived: boolean
    designation: string

    modified_by: string
    modified_at: Date
    modifier: I_userDetails

    group: I_userGroup
    permissions: string[]
}