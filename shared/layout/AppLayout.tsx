'use client'

import Link from 'next/link'
import { ReactNode } from 'react'
import { useRouter } from 'next/navigation'

type Props = {
    children: ReactNode
}

export function AppLayout({ children }: Props) {
    const router = useRouter()

    return (
        <div className="min-h-screen bg-gray-100">
            <aside className="fixed left-0 top-0 h-screen w-64 border-r bg-white p-5">
                <h1 className="mb-8 text-xl font-bold text-gray-900">Femida</h1>

                <nav className="space-y-2">
                    <Link className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100" href="/dashboard">
                        Dashboard
                    </Link>
                    <Link className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100" href="/repositories">
                        Repositories
                    </Link>
                    <Link className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100" href="/metrics/delivery">
                        Delivery metrics
                    </Link>
                    <Link className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100" href="/metrics/review">
                        Review metrics
                    </Link>
                </nav>
            </aside>

            <main className="ml-64 min-h-screen p-8">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="mb-6 rounded border bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                    ← Назад
                </button>

                {children}
            </main>
        </div>
    )
}
