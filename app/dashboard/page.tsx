'use client'

import { useEffect, useState } from 'react'
import { AppLayout } from '@/shared/layout/AppLayout'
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
        getRepositories()
            .then((repositories) => {
                setRepositories(repositories)

                if (repositories.length > 0) {
                    setSelectedProjectId(repositories[0].external_id)
                }
            })
            .catch((error) => {
                console.error('Failed to load repositories', error)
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
        <AppLayout>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

            <p className="mt-2 text-gray-500">
                Огляд інженерних метрик для вибраного репозиторію
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border bg-white p-5 md:grid-cols-2">
                <div>
                    <label className="mb-2 block text-sm text-gray-500">
                        Репозиторій
                    </label>

                    <select
                        className="w-full rounded border px-3 py-2"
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
                    {repositories.length === 0 && (
                        <p className="mt-3 text-sm text-gray-500">
                            Немає збережених репозиторіїв. Спочатку додай репозиторій на сторінці Repositories.
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm text-gray-500">
                        Гілка для аналізу
                    </label>

                    <input
                        className="w-full rounded border px-3 py-2"
                        value={sourceBranch}
                        onChange={(event) => setSourceBranch(event.target.value)}
                    />
                </div>
            </div>

            {loading && (
                <div className="mt-4 text-sm text-gray-500">
                    Завантаження метрик...
                </div>
            )}

            {metrics && (
                <div className="mt-8">
                    <MetricsOverview metrics={metrics} />
                </div>
            )}
        </AppLayout>
    )
}
