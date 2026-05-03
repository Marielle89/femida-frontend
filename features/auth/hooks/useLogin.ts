'use client'

import { useState } from 'react'
import { loginRequest } from '../api/login'
import { saveTokens } from '@/shared/lib/tokenStorage'
import { useRouter } from 'next/navigation'

export function useLogin() {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function login(login: string, password: string) {
        setLoading(true)

        try {
            const response = await loginRequest({ login, password })

            saveTokens(response.access_token, response.refresh_token)

            router.push('/dashboard')
        } catch (e) {
            alert('Login failed')
        } finally {
            setLoading(false)
        }
    }

    return { login, loading }
}
