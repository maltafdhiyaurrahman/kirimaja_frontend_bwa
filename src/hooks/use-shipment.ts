import type { CreateShipmentRequest } from "@/lib/api"
import { ShipmentService } from "@/lib/api/services/shipment"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"

export const ShipmentKeys = {
    all: ['shipments'] as const,
    lists: () => [...ShipmentKeys.all, "list"] as const,
    list: (filters: string) => [...ShipmentKeys.lists(), {filters}] as const,
    details: () => [...ShipmentKeys.all, "details"] as const,
    detail: (id: number) => [...ShipmentKeys.details(), id] as const
}

export const useShipments = () => {
    return useQuery({
        queryKey: ShipmentKeys.lists(),
        queryFn: ShipmentService.getAll,
        staleTime: 5 * 6 * 1000
    })
}

export const useShipment = (id: number) => {
    return useQuery({
        queryKey: ShipmentKeys.detail(id),
        queryFn: () => ShipmentService.getById(id),
        enabled: !!id,
        staleTime: 5 * 6 * 1000
    })
}

export const useCreateShipment = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: CreateShipmentRequest) =>
            ShipmentService.create(data),
        onSuccess: () => {
            toast.success("Perngiriman berhasil dibuat")
            queryClient.invalidateQueries({queryKey: ShipmentKeys.lists()})
        },
        onError: (error: Error) => {
            toast.error(error.message)
        }
    })
}

export const useDownloadPdf = () => {
    return useMutation({
        mutationFn: (id: number) => ShipmentService.downloadPdf(id),
        onSuccess: (blob) => {
            const url = window.URL.createObjectURL(blob)
            const link = document.createElement("a")
            link.href = url
            link.download = `shipment-${Date.now()}.pdf`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            window.URL.revokeObjectURL(url)

            toast.success("PDF berhasil diunduh")
        },
        onError: (error: Error) => {
            toast.error(error.message)
        }
    })
}

export const useTrackShipment = () => {
    return useMutation({
        mutationFn: (trackingNumber: string) => 
            ShipmentService.trackByNumber(trackingNumber),
        onError: (error: Error) => {
            toast.error(error.message)
        }
    })
}