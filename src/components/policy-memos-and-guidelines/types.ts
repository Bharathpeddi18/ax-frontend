import { I_userDetails } from "@/modules/user-management/users/types"

export interface I_PolicyMemosAndGuidelines {
    id: string;
    title: string;
    type: "folder" | "file";
    storage_key: string | null;
    parent_id: string | null;
    is_archived: boolean

    created_by: string;
    created_at: Date;
    creator: I_userDetails;

    modified_by: string;
    modified_at: Date;
    modifier: I_userDetails;
}