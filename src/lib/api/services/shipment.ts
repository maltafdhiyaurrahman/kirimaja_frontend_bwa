import { handleAxiosError } from "@/lib/utils/error-handler";
import { apiClient } from "../axios";
import type{  ShipmentResponse,  Shipment, ShipmentDetailResponse, CreateShipmentRequest } from "../types/shipment";
import type { AxiosErrorType } from "@/lib/utils/api-error-types";

export const ShipmentService = {
    async getAll(): Promise<Shipment[]> {
        try {
            const response = await apiClient.get<ShipmentResponse>('/shipments')
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async getById(id: number): Promise<Shipment | null> {
        try {
            const response = await apiClient.get<ShipmentDetailResponse>(`/shipments/${id}`)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async create(data: CreateShipmentRequest): Promise<Shipment> {
        try {
            const response = await apiClient.post<ShipmentDetailResponse>('/shipments', data)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async downloadPdf(id: number): Promise<Blob> {
        try {
            const response = await apiClient.get(`/shipments/${id}/pdf`, {
                responseType : "blob"
            })
            return response.data as Blob
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async trackByNumber(trackingNumber: string): Promise<Shipment> {
        try {
            const response = await apiClient.get<ShipmentDetailResponse>(`/shipments/tracking/${trackingNumber}`)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    }
}