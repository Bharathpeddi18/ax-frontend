import { I_userDetails } from "@/modules/user-management/users/types"

export interface I_Calendar {
    id: string
    title: string
    description: string
    type: "event" | "meeting" | "training" | 'general'
    start_date: Date
    end_date: Date
    is_all_day: boolean
    location: string
    recurrence_rule: string

    created_by: string
    created_at: Date
    creator: I_userDetails

    modified_by: string
    modified_at: Date
    modifier: I_userDetails
}