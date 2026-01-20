export interface ApiError {
    message: string
    error?: string
    statusCode?: number
    errors?: Array<{
        path: string
        message: string
    }>
}

export interface AxiosErrorType {
    response?: {
        data: ApiError
        status: number
    }
    code?: string
    message?: string
}

export const isAxiosError = (error: unknown): error is AxiosErrorType => {
    return Boolean(error && typeof error == "object" && "response" in error)
}