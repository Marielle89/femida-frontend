'use client'

import { useEffect, useState } from 'react'
import { getRepositories } from '@/features/repositories/api/getRepositories'
import { CodeRepository } from '@/features/repositories/types'
import { getDashboardMetrics } from '@/features/metrics/api/getDashboardMetrics'
import { DashboardMetrics } from '@/features/metrics/types'
import { MetricsOverview } from '@/features/metrics/components/MetricsOverview'

export default function DashboardPage() {
    const [repositories, setRepositories] = useState<CodeRepository[]>([])
    const [selectedProjectId, setSelectedProjectId] = useState('')
    const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
    const [loading, setLoading] = useState(false)
    const [sourceBranch, setSourceBranch] = useState('master')

    useEffect(() => {
        console.log('Dashboard mounted')

        getRepositories()
            .then((repositories) => {
                console.log('repositories', repositories)
                setRepositories(repositories)

                if (repositories.length > 0) {
                    setSelectedProjectId(repositories[0].external_id)
                }
            })
            .catch((error) => {
                console.error('failed to load repositories', error)
            })
    }, [])

    useEffect(() => {
        if (!selectedProjectId) {
            return
        }

        setLoading(true)

        getDashboardMetrics({
            project_id: selectedProjectId,
            target_branch: sourceBranch,
        })
            .then(setMetrics)
            .finally(() => setLoading(false))
    }, [selectedProjectId, sourceBranch])

    return (
        <main className="p-6 bg-gray-100 min-h-screen">
            <div className="mb-6">
                <h1 className="text-2xl font-semibold text-gray-900">
                    Dashboard
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Огляд інженерних метрик для вибраного репозиторію
                </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-4 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm text-gray-500 mb-2">
                        Репозиторій
                    </label>

                    <select
                        className="border rounded px-3 py-2 w-full"
                        value={selectedProjectId}
                        onChange={(event) => setSelectedProjectId(event.target.value)}
                    >
                        {repositories.map((repository) => (
                            <option
                                key={repository.external_id}
                                value={repository.external_id}
                            >
                                {repository.name} ({repository.full_path})
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm text-gray-500 mb-2">
                        Source branch
                    </label>

                    <input
                        className="border rounded px-3 py-2 w-full"
                        value={sourceBranch}
                        onChange={(event) => setSourceBranch(event.target.value)}
                        placeholder="master"
                    />
                </div>
            </div>

            {loading && <p>Завантаження метрик...</p>}

            {!loading && metrics && <MetricsOverview metrics={metrics} />}
        </main>
    )
}
