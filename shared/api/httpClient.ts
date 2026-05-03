import { getAccessToken } from '@/shared/lib/tokenStorage'

const API_URL = process.env.NEXT_PUBLIC_API_URL

type RequestOptions = {
    authorized?: boolean
}

export async function httpGet<T>(
    url: string,
    options: RequestOptions = {},
): Promise<T> {
    return httpRequest<T>('GET', url, undefined, options)
}

export async function httpPost<T>(
    url: string,
    body?: unknown,
    options: RequestOptions = {},
): Promise<T> {
    return httpRequest<T>('POST', url, body, options)
}

async function httpRequest<T>(
    method: string,
    url: string,
    body?: unknown,
    options: RequestOptions = {},
): Promise<T> {
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    }

    if (options.authorized) {
        const accessToken = getAccessToken()

        if (accessToken) {
            headers.Authorization = `Bearer ${accessToken}`
        }
    }

    const response = await fetch(`${API_URL}${url}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
    })

    if (response.status === 401) {
        localStorage.clear()
        window.location.href = '/login'
        throw new Error('Unauthorized')
    }

    if (!response.ok) {
        throw new Error('Request failed')
    }

    return response.json()
}
