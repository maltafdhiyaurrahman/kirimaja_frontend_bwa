import type { UpdateProfileWithAvatarRequest } from "@/lib/api"
import { ProfileService } from "@/lib/api/services/profile"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"

export const ProfileKeys = {
    all: ['profile'] as const,
    details: () => [...ProfileKeys.all, "detail"] as const,
    detail: () => [...ProfileKeys.details()] as const,
}

export const useProfile = () => {
    return useQuery({
        queryKey: ProfileKeys.detail(),
        queryFn: ProfileService.getProfile,
        staleTime: 5 * 60 * 1000
    })
}

export const useUpdateProfileWithAvatar = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: UpdateProfileWithAvatarRequest) => 
            ProfileService.updateProfileWithAvatar(data),
        onSuccess: (updateProfile) => {
            toast.success("Profil berhasil diperbarui")
            queryClient.setQueryData(ProfileKeys.detail(), updateProfile)
        },
        onError: (error: Error) => {
            toast.error(error.message)
        }
    })
}