import type { CreateUserAddressRequest } from "@/lib/api"
import { UserAddressSerivice } from "@/lib/api/services/user-address"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import type { UpdateUserAddressRequest } from "../lib/api/types/user-address";
import toast from "react-hot-toast"

export const userAddressKeys = {
    all: ["user-addresses"] as const,
    lists: () => [...userAddressKeys.all, "list"] as const,
    list: (filters: string) => [...userAddressKeys.lists(), {filters}] as const,
    details: () => [...userAddressKeys.all, "details"] as const,
    detail: (id: number) => [...userAddressKeys.details(), {id} as const]
}

export const useUserAddresses = () => {
    return useQuery({
        queryKey: userAddressKeys.lists(),
        queryFn: UserAddressSerivice.getAll,
        staleTime: 5 * 6 * 1000
    })
}

export const useUserAddress = (id: number) => {
    return useQuery({
        queryKey: userAddressKeys.detail(id),
        queryFn: () => UserAddressSerivice.getById(id),
        staleTime: 5 * 6 * 1000
    })
}

export const useCreateUserAddress = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: CreateUserAddressRequest) =>
            UserAddressSerivice.create(data),
        onSuccess: (createdAddress) => {
            toast.success("Alamat berhasil ditambahkan")
            queryClient.invalidateQueries({
                queryKey: userAddressKeys.lists()
            })

            if (createdAddress && createdAddress.id) {
                queryClient.setQueryData(
                    userAddressKeys.detail(createdAddress.id),
                    createdAddress
                )
            }
        },
        onError: (error: Error) => {
            toast.error(error.message)
        }
    })
}

export const useUpdateUserAddress = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            id,
            data
        } : {
            id: number,
            data: UpdateUserAddressRequest
        }) => UserAddressSerivice.udpate(id,data),
        onSuccess: (updatedAddress, variables) => {
            toast.success("Alamat berhasil diperbarui")
            queryClient.invalidateQueries({
                queryKey: userAddressKeys.lists()
            })

            if (updatedAddress && updatedAddress.id) {
                queryClient.setQueryData(
                    userAddressKeys.detail(updatedAddress.id),
                    updatedAddress
                )
            } else {
                queryClient.invalidateQueries({
                    queryKey: userAddressKeys.detail(variables.id)
                })
            }
        },
        onError: (error: Error) => {
            toast.error(error.message)
        }
    })
}

export const useDeleteUserAddress = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: number) => UserAddressSerivice.delete(id),
        onSuccess: (_, deletedId) => {
            toast.success("Alamat berhasil dihapus")
            queryClient.invalidateQueries({
                queryKey: userAddressKeys.lists()
            })
            queryClient.removeQueries({
                queryKey: userAddressKeys.detail(deletedId)
            })
        },
        onError: (error: Error) => {
            toast.error(error.message)
        }
    })
}

