export const KEYS_PERMISSIONS:any = {
    CONTENT_MANAGEMENT: {
        CREATE: 'content_management_create',
        READ: 'content_management_read',
        UPDATE: 'content_management_update',
        DELETE: 'content_management_delete',
    },
    USER_MANAGEMENT: {
        CREATE: 'user_management_create',
        READ: 'user_management_read',
        UPDATE: 'user_management_update',
        DELETE: 'user_management_delete',
    }
} as const

export type PermissionCode = typeof KEYS_PERMISSIONS[keyof typeof KEYS_PERMISSIONS]