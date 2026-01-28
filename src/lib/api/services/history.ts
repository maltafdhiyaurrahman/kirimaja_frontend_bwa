import { handleAxiosError } from "@/lib/utils/error-handler";
import { apiClient } from "../axios";
import type { Shipment } from "../types";
import type  { SingleHistoryResponse,  HistoryResponse } from "../types/history";
import type { AxiosErrorType } from "@/lib/utils/api-error-types";

export const historyService = {
    async getAll(): Promise<Shipment[]> {
        try {
            const response = await apiClient.get<HistoryResponse>("/history")
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async getById(id: number): Promise<Shipment> {
        try {
            const response = await apiClient.get<SingleHistoryResponse>(`/history/${id}`)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error (errorMessage)
        }
    }
}