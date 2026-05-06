'use client'

import { useState } from 'react'
import { useLogin } from '../hooks/useLogin'

export function LoginForm() {
    const { login, loading } = useLogin()

    const [userLogin, setUserLogin] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(event: React.FormEvent) {
        event.preventDefault()
        login(userLogin, password)
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
            <section className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Femida</h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Увійди до системи аналізу інженерних метрик
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Логін
                        </label>

                        <input
                            className="w-full rounded-lg border px-4 py-3 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                            placeholder="Введи логін"
                            value={userLogin}
                            onChange={(event) => setUserLogin(event.target.value)}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Пароль
                        </label>

                        <input
                            type="password"
                            className="w-full rounded-lg border px-4 py-3 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                            placeholder="Введи пароль"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading || userLogin.trim() === '' || password.trim() === ''}
                        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? 'Вхід...' : 'Увійти'}
                    </button>
                </form>
            </section>
        </main>
    )
}
