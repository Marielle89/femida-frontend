'use client'

import { useEffect, useState } from 'react'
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
            const repositories = await discoverRepositories({
                namespace,
            })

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

        await saveRepositories(selectedRepositories)
        await loadSavedRepositories()

        setSelectedExternalIds([])
    }

    return (
        <main className="p-6">
            <h1 className="text-2xl font-semibold mb-6">Repositories</h1>

            <section className="bg-white rounded-lg shadow p-4 mb-6">
                <h2 className="text-lg font-medium mb-4">Discover repositories</h2>

                <div className="flex gap-3">
                    <input
                        className="border rounded px-3 py-2 w-full"
                        placeholder="Namespace, наприклад paycord"
                        value={namespace}
                        onChange={(event) => setNamespace(event.target.value)}
                    />

                    <button
                        className="bg-blue-600 text-white rounded px-4 py-2 disabled:opacity-50"
                        onClick={handleDiscover}
                        disabled={loading || namespace.trim() === ''}
                    >
                        {loading ? 'Loading...' : 'Discover'}
                    </button>
                </div>
            </section>

            {discoveredRepositories.length > 0 && (
                <section className="bg-white rounded-lg shadow p-4 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-medium">Discovered repositories</h2>

                        <button
                            className="bg-green-600 text-white rounded px-4 py-2 disabled:opacity-50"
                            onClick={handleSaveSelected}
                            disabled={selectedExternalIds.length === 0}
                        >
                            Save selected
                        </button>
                    </div>

                    <div className="space-y-2">
                        {discoveredRepositories.map((repository) => (
                            <label
                                key={repository.external_id}
                                className="flex items-center gap-3 border rounded p-3 cursor-pointer"
                            >
                                <input
                                    type="checkbox"
                                    checked={selectedExternalIds.includes(repository.external_id)}
                                    onChange={() => toggleRepository(repository.external_id)}
                                />

                                <div>
                                    <div className="font-medium">{repository.name}</div>
                                    <div className="text-sm text-gray-500">{repository.full_path}</div>
                                </div>
                            </label>
                        ))}
                    </div>
                </section>
            )}

            <section className="bg-white rounded-lg shadow p-4">
                <h2 className="text-lg font-medium mb-4">Saved repositories</h2>

                {savedRepositories.length === 0 ? (
                    <p className="text-gray-500">No saved repositories yet.</p>
                ) : (
                    <div className="space-y-2">
                        {savedRepositories.map((repository) => (
                            <div
                                key={repository.id}
                                className="border rounded p-3"
                            >
                                <div className="font-medium">{repository.name}</div>
                                <div className="text-sm text-gray-500">{repository.full_path}</div>
                                <div className="text-xs text-gray-400">External ID: {repository.external_id}</div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    )
}
