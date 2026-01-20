import { useQuery } from "@tanstack/react-query"
import { useAuth } from "./use-auth"
import { permissionService } from "@/lib/api/services/permission"

export const usePermission = () => {
    const { user } = useAuth()

    const hasPermission = (permissionkey: string): boolean => {
        if (!user || !user.role) {
            return false
        }

        return (
            user.role.permissions?.some(
                (permission) => permission.key == permissionkey
            ) || false
        )
    }

    const hasAnyPermission = (permissionKey: string[]): boolean => {
        return permissionKey.some((key) => hasPermission(key))
    } 

    const hasAllPermission = (permissionKeys: string[]): boolean => {
        return permissionKeys.every((key) => hasPermission(key))
    } 

    return {
        hasPermission,
        hasAnyPermission,
        hasAllPermission
    }
}

export const usePermissionApi = () => {
    return useQuery({
        queryKey: ["permissions"],
        queryFn: permissionService.getPermissions,
        staleTime: 10 * 60 * 1000
    })
}