import { PermissionCode } from '@/constants/permissions'
import { userContext } from '@/contexts/user-context'
import { useContext } from 'react'

export const usePermissions = () => {
    const { userData } = useContext(userContext)

    const hasPermission = (permission: PermissionCode): boolean => {
        return userData?.permissions?.includes(permission) ?? false
    }

    return {
        hasPermission
    }
}