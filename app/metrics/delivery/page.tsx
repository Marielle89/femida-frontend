'use client'

import { useEffect, useState } from 'react'
import { AppLayout } from '@/shared/layout/AppLayout'
import { getRepositories } from '@/features/repositories/api/getRepositories'
import { CodeRepository } from '@/features/repositories/types'
import { getDashboardMetrics } from '@/features/metrics/api/getDashboardMetrics'
import { getBranches } from '@/features/metrics/api/getBranches'
import { DashboardMetrics } from '@/features/metrics/types'
import { MetricCard } from '@/features/metrics/components/MetricCard'

function formatMinutes(value: number | null): string {
    if (value === null || value === 0) {
        return '—'
    }

    if (value < 60) {
        return `${value} хв`
    }

    if (value < 1440) {
        return `${Math.round(value / 60)} год`
    }

    const days = Math.floor(value / 1440)
    const hours = Math.round((value % 1440) / 60)

    return hours > 0 ? `${days} д ${hours} год` : `${days} д`
}

export default function DeliveryMetricsPage() {
    const [repositories, setRepositories] = useState<CodeRepository[]>([])
    const [branches, setBranches] = useState<string[]>([])
    const [selectedProjectId, setSelectedProjectId] = useState('')
    const [selectedBranch, setSelectedBranch] = useState('')
    const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)

    const [loadingRepositories, setLoadingRepositories] = useState(false)
    const [loadingBranches, setLoadingBranches] = useState(false)
    const [loadingMetrics, setLoadingMetrics] = useState(false)

    useEffect(() => {
        setLoadingRepositories(true)

        getRepositories()
            .then((repositories) => {
                setRepositories(repositories)

                if (repositories.length > 0) {
                    setSelectedProjectId(repositories[0].external_id)
                }
            })
            .finally(() => setLoadingRepositories(false))
    }, [])

    useEffect(() => {
        if (!selectedProjectId) {
            setBranches([])
            setSelectedBranch('')
            setMetrics(null)
            return
        }

        setLoadingBranches(true)
        setBranches([])
        setSelectedBranch('')
        setMetrics(null)

        getBranches(selectedProjectId)
            .then((branches) => {
                setBranches(branches)

                if (branches.length > 0) {
                    setSelectedBranch(branches[0])
                }
            })
            .finally(() => setLoadingBranches(false))
    }, [selectedProjectId])

    useEffect(() => {
        if (!selectedProjectId || !selectedBranch) {
            return
        }

        setLoadingMetrics(true)

        getDashboardMetrics({
            project_id: selectedProjectId,
            target_branch: selectedBranch,
        })
            .then(setMetrics)
            .finally(() => setLoadingMetrics(false))
    }, [selectedProjectId, selectedBranch])

    return (
        <AppLayout>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Delivery metrics
                </h1>

                <p className="mt-2 text-gray-500">
                    Аналіз швидкості доставки змін у вибраному репозиторії та гілці.
                </p>
            </div>

            <section className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900">
                    Параметри аналізу
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm text-gray-500">
                            Репозиторій
                        </label>

                        <select
                            className="w-full rounded border px-3 py-2"
                            value={selectedProjectId}
                            onChange={(event) => setSelectedProjectId(event.target.value)}
                            disabled={loadingRepositories}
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
                        <label className="mb-2 block text-sm text-gray-500">
                            Гілка для аналізу
                        </label>

                        <select
                            className="w-full rounded border px-3 py-2"
                            value={selectedBranch}
                            onChange={(event) => setSelectedBranch(event.target.value)}
                            disabled={loadingBranches || branches.length === 0}
                        >
                            {branches.map((branch) => (
                                <option key={branch} value={branch}>
                                    {branch}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {repositories.length === 0 && !loadingRepositories && (
                    <p className="mt-4 rounded border border-dashed p-4 text-sm text-gray-500">
                        Немає збережених репозиторіїв. Спочатку додай репозиторій на сторінці Repositories.
                    </p>
                )}

                {selectedProjectId && branches.length === 0 && !loadingBranches && (
                    <p className="mt-4 rounded border border-dashed p-4 text-sm text-gray-500">
                        Для вибраного репозиторію ще немає збережених гілок. Запусти синхронізацію даних.
                    </p>
                )}
            </section>

            {(loadingRepositories || loadingBranches || loadingMetrics) && (
                <p className="text-sm text-gray-500">
                    Завантаження даних...
                </p>
            )}

            {!loadingMetrics && metrics && (
                <section className="rounded-xl border bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Показники доставки
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Метрики характеризують швидкість проходження змін від розробки до злиття.
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                        <MetricCard
                            title="Lead Time"
                            value={
                                metrics.leadTime.count === 0
                                    ? '—'
                                    : formatMinutes(metrics.leadTime.average_minutes)
                            }
                            description={
                                metrics.leadTime.count === 0
                                    ? 'Немає даних для розрахунку'
                                    : `Середнє значення на основі ${metrics.leadTime.count} MR`
                            }
                        />

                        <MetricCard
                            title="Cycle Time"
                            value={formatMinutes(metrics.cycleTimeAverageMinutes)}
                            description="Середній час існування merge request"
                        />

                        <MetricCard
                            title="Throughput"
                            value={String(metrics.throughputCount)}
                            description="Кількість змерджених merge request"
                        />
                    </div>
                </section>
            )}
        </AppLayout>
    )
}