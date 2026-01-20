import { handleAxiosError } from "@/lib/utils/error-handler";
import { apiClient } from "../axios";
import { type ShipmentResponse, type Shipment, type ShipmentDetailResponse } from "../types";
import type { AxiosErrorType } from "@/lib/utils/api-error-types";

export const deliveryService = {
    async getCourierShipment(): Promise<Shipment[]> {
        try {
            const response = await apiClient.get<ShipmentResponse>('/shipments/courier/list')
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async pickShipment(trackingNumber: string): Promise<Shipment> {
        try {
            const response = await apiClient.get<ShipmentDetailResponse>(
                `/shipments/courier/pick/${trackingNumber}`
            )
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async pickupShipment(
        trackingNumber: string,
        photo: File
    ): Promise<Shipment> {
        try {
            const formData = new FormData()
            formData.append("photo", photo)

            const response = await apiClient.post<ShipmentDetailResponse>(
                `/shipments/courier/pickup/${trackingNumber}`,
                formData,
                {
                    headers: {
                        "Content-Type" : "multipart/form-data"
                    }
                }
            )

            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async deliverToBranch(trackingNumber: string): Promise<Shipment> {
        try {
            const response = await apiClient.get<ShipmentDetailResponse>(`/shipments/courier/deliver-to-branch/${trackingNumber}`)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async pickFromBranch(trackingNumber: string): Promise<Shipment> {
        try {
            const response = await apiClient.get<ShipmentDetailResponse>(`/shipments/courier/pick-from-branch/${trackingNumber}`)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },
    
    async pickupFromBranch(trackingNumber: string): Promise<Shipment> {
        try {
            const response = await apiClient.get<ShipmentDetailResponse>(`/shipments/courier/pickup-from-branch/${trackingNumber}`)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async deliverToCustomer(
        trackingNumber: string,
        photo: File
    ): Promise<Shipment> {
        try {
            const formData = new FormData()
            formData.append("photo", photo)

            const response = await apiClient.post<ShipmentDetailResponse>(
                `/shipments/courier/deliver-to-customer/${trackingNumber}`,
                formData,
                {
                    headers: {
                        "Content-Type" : "multipart/form-data"
                    }
                }
            )

            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },
}