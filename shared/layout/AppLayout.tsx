'use client'

import Link from 'next/link'
import { ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { clearTokens } from '@/shared/lib/tokenStorage'

type Props = {
    children: ReactNode
}

const menuItems = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/repositories', label: 'Repositories' },
    { href: '/metrics/delivery', label: 'Delivery metrics' },
    { href: '/metrics/review', label: 'Review metrics' },
]

export function AppLayout({ children }: Props) {
    const pathname = usePathname()
    const router = useRouter()

    function handleLogout() {
        clearTokens()
        router.push('/login')
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r bg-white p-5">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Femida</h1>
                    <p className="mt-1 text-xs text-gray-500">
                        Engineering metrics
                    </p>
                </div>

                <nav className="mt-8 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={
                                    isActive
                                        ? 'block rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white'
                                        : 'block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
                                }
                            >
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>

                <div className="mt-auto space-y-3">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                        ← Назад
                    </button>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full rounded-lg bg-gray-900 px-3 py-2 text-sm text-white hover:bg-gray-800"
                    >
                        Вийти
                    </button>
                </div>
            </aside>

            <main className="ml-64 min-h-screen p-8">
                {children}
            </main>
        </div>
    )
}
