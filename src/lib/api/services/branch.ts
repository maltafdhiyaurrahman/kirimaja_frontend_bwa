import { handleAxiosError } from "@/lib/utils/error-handler";
import { apiClient } from "../axios";
import type { BranchResponse, SingleBranchResponse,  Branch, CreateBranchRequest } from "../types";
import type { AxiosErrorType } from "@/lib/utils/api-error-types";

export const branchService = {
    async getAll(): Promise<Branch[]> {
        try {
            const response = await apiClient.get<BranchResponse>('/branches')
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async getById(id: number): Promise<Branch | null> {
        try {
            const response = await apiClient.get<SingleBranchResponse>(`/branches/${id}`)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async create(data: CreateBranchRequest): Promise<Branch> {
        try {
            const response = await apiClient.post<SingleBranchResponse>('/branches', data)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async update(id: number, data: Partial<CreateBranchRequest>): Promise<Branch> {
        try {
            const response = await apiClient.patch<SingleBranchResponse>(`/branches/${id}`, data)
            return response.data.data
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    },

    async delete(id: number): Promise<boolean> {
        try {
            await apiClient.delete(`/branches/${id}`)
            return true
        } catch (error) {
            const errorMessage = handleAxiosError(error as AxiosErrorType)
            throw new Error(errorMessage)
        }
    }
}