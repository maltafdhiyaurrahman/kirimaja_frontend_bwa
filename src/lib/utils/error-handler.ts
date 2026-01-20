import type { ApiError, AxiosErrorType } from "./api-error-types";

export const handleApiError = (errorData: ApiError): string => {
    if (errorData.errors && Array.isArray(errorData.errors)) {
        const validationMessage = errorData.errors
            .map((error) => error.message)
            .join(', ')
        return validationMessage
    }

    return errorData.message || "Terjadi kesalahan. Silahkan coba lagi."
}

export const parseApiError = async (response: Response): Promise<string> => {
    try {
        const errorData: ApiError = await response.json()
        return handleApiError(errorData)
    } catch (error) {
        return response.statusText || "Terjadi kesalahan. Silahkan coba lagi."
    }
}

export const handleAxiosError = (error: AxiosErrorType): string => {
    console.log("Error Debug:", error);
    if (error.response?.data) {
        const errorData: ApiError = error.response.data
        return handleApiError(errorData)
    }

    if (error.code == "ECONNABORATED") {
        return "Request timeout, silahkan coba lagi."
    }

    if (error.message == "NETWORK ERROR") {
        return "Tidak dapat terhubung ke server. Silahkan cek koneksi jaringan Anda."
    }

    return error.message || "Terjadi kesalahan. Silahkan coba lagi."
}