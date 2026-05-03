'use client'

import { useState } from 'react'
import { useLogin } from '../hooks/useLogin'

export function LoginForm() {
    const { login, loading } = useLogin()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        login(email, password)
    }

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: 300 }}>
            <h2>Login</h2>

            <input
                placeholder="Login"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" disabled={loading}>
                {loading ? 'Loading...' : 'Login'}
            </button>
        </form>
    )
}
