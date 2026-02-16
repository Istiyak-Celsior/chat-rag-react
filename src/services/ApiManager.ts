/**
 * ApiManager.ts
 * 
 * A generic service to handle HTTP requests using the native fetch API.
 * Provides typed methods for GET, POST, PUT, and DELETE operations.
 */

export class ApiError extends Error {
    public status: number;
    public statusText: string;
    public data: any;

    constructor(status: number, statusText: string, data: any) {
        super(`API Error: ${status} ${statusText}`);
        this.status = status;
        this.statusText = statusText;
        this.data = data;
        this.name = 'ApiError';
    }
}

export class ApiManager {
    private baseURL: string;
    private headers: HeadersInit;

    constructor(baseURL: string) {
        this.baseURL = baseURL;
        this.headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        };
    }

    /**
     * Set custom headers (e.g., for authentication tokens)
     * @param headers Headers to merge with existing headers
     */
    public setHeaders(headers: HeadersInit) {
        this.headers = { ...this.headers, ...headers };
    }

    /**
     * Internal request handler
     */
    /**
     * Internal request handler
     */
    protected async request<T>(endpoint: string, options: RequestInit): Promise<T> {
        let url = `${this.baseURL}${endpoint}`;

        const headers = {
            ...this.headers,
            ...options.headers,
        } as Record<string, string>;

        // If explicitly set to null/undefined via options, remove it.
        // Or if body is FormData, let the browser set it?
        // Actually, if we pass Content-Type: undefined in options.headers, it might remain as undefined key in spread?
        // Let's clean it up.

        // Detect FormData
        if (options.body instanceof FormData) {
            delete headers['Content-Type'];
        }

        try {
            const response = await fetch(url, {
                ...options,
                headers,
            });

            // Handle non-successful responses
            if (!response.ok) {
                let errorData;
                try {
                    errorData = await response.json();
                } catch {
                    errorData = await response.text();
                }
                throw new ApiError(response.status, response.statusText, errorData);
            }

            // Handle successful responses (204 No Content check)
            if (response.status === 204) {
                return {} as T;
            }

            return await response.json();
        } catch (error) {
            // Re-throw generic error if it's not already an ApiError
            if (error instanceof ApiError) {
                throw error;
            }
            throw new Error(error instanceof Error ? error.message : 'Unknown API Error');
        }
    }

    // ... existing get/post/put/delete ...

    /**
     * POST FormData request (Multipart)
     */
    public async postFormData<T>(endpoint: string, formData: FormData): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: formData,
        });
    }

    /**
     * GET request
     */
    public async get<T>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<T> {
        let url = endpoint;

        if (params) {
            const queryString = new URLSearchParams(
                Object.entries(params).map(([key, value]) => [key, String(value)])
            ).toString();
            url += `?${queryString}`;
        }

        return this.request<T>(url, { method: 'GET' });
    }

    /**
     * POST request
     */
    public async post<T>(endpoint: string, data: any): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    /**
     * PUT request
     */
    public async put<T>(endpoint: string, data: any): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    /**
     * DELETE request
     */
    public async delete<T>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'DELETE' });
    }
}

// Export a default instance
export const apiManager = new ApiManager("dummy");
