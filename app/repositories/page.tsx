'use client'

import { useEffect, useState } from 'react'
import { AppLayout } from '@/shared/layout/AppLayout'
import { discoverRepositories } from '@/features/repositories/api/discoverRepositories'
import { getRepositories } from '@/features/repositories/api/getRepositories'
import { saveRepositories } from '@/features/repositories/api/saveRepositories'
import { CodeRepository } from '@/features/repositories/types'

export default function RepositoriesPage() {
    const [namespace, setNamespace] = useState('')
    const [discoveredRepositories, setDiscoveredRepositories] = useState<CodeRepository[]>([])
    const [savedRepositories, setSavedRepositories] = useState<CodeRepository[]>([])
    const [selectedExternalIds, setSelectedExternalIds] = useState<string[]>([])
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        loadSavedRepositories()
    }, [])

    async function loadSavedRepositories() {
        const repositories = await getRepositories()
        setSavedRepositories(repositories)
    }

    async function handleDiscover() {
        setLoading(true)

        try {
            const repositories = await discoverRepositories({ namespace })
            setDiscoveredRepositories(repositories)
            setSelectedExternalIds([])
        } finally {
            setLoading(false)
        }
    }

    function toggleRepository(externalId: string) {
        setSelectedExternalIds((previous) =>
            previous.includes(externalId)
                ? previous.filter((id) => id !== externalId)
                : [...previous, externalId],
        )
    }

    async function handleSaveSelected() {
        const selectedRepositories = discoveredRepositories.filter((repository) =>
            selectedExternalIds.includes(repository.external_id),
        )

        setSaving(true)

        try {
            await saveRepositories(selectedRepositories)
            await loadSavedRepositories()
            setSelectedExternalIds([])
        } finally {
            setSaving(false)
        }
    }

    return (
        <AppLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Repositories</h1>
                <p className="mt-2 text-gray-500">
                    Пошук, вибір та збереження репозиторіїв для подальшого аналізу.
                </p>
            </div>

            <section className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900">
                    Пошук репозиторіїв
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Вкажи namespace, щоб отримати список репозиторіїв із GitLab.
                </p>

                <div className="mt-4 flex gap-3">
                    <input
                        className="w-full rounded border px-3 py-2"
                        placeholder="Наприклад: paycord"
                        value={namespace}
                        onChange={(event) => setNamespace(event.target.value)}
                    />

                    <button
                        className="rounded bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
                        onClick={handleDiscover}
                        disabled={loading || namespace.trim() === ''}
                    >
                        {loading ? 'Пошук...' : 'Знайти'}
                    </button>
                </div>
            </section>

            {discoveredRepositories.length > 0 && (
                <section className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">
                                Знайдені репозиторії
                            </h2>
                            <p className="text-sm text-gray-500">
                                Обери репозиторії, які потрібно додати до системи.
                            </p>
                        </div>

                        <button
                            className="rounded bg-green-600 px-5 py-2 text-white disabled:opacity-50"
                            onClick={handleSaveSelected}
                            disabled={saving || selectedExternalIds.length === 0}
                        >
                            {saving ? 'Збереження...' : 'Зберегти вибрані'}
                        </button>
                    </div>

                    <div className="space-y-2">
                        {discoveredRepositories.map((repository) => (
                            <label
                                key={repository.external_id}
                                className="flex cursor-pointer items-center gap-3 rounded border p-3 hover:bg-gray-50"
                            >
                                <input
                                    type="checkbox"
                                    checked={selectedExternalIds.includes(repository.external_id)}
                                    onChange={() => toggleRepository(repository.external_id)}
                                />

                                <div>
                                    <div className="font-medium text-gray-900">
                                        {repository.name}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        {repository.full_path}
                                    </div>
                                </div>
                            </label>
                        ))}
                    </div>
                </section>
            )}

            <section className="rounded-xl border bg-white p-5 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900">
                    Збережені репозиторії
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Ці репозиторії використовуються worker-ом для збору даних і розрахунку метрик.
                </p>

                {savedRepositories.length === 0 ? (
                    <p className="mt-4 rounded border border-dashed p-4 text-sm text-gray-500">
                        Збережених репозиторіїв поки немає.
                    </p>
                ) : (
                    <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                        {savedRepositories.map((repository) => (
                            <div
                                key={repository.id}
                                className="rounded border p-4"
                            >
                                <div className="font-medium text-gray-900">
                                    {repository.name}
                                </div>

                                <div className="mt-1 text-sm text-gray-500">
                                    {repository.full_path}
                                </div>

                                <div className="mt-2 text-xs text-gray-400">
                                    External ID: {repository.external_id}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </AppLayout>
    )
}
