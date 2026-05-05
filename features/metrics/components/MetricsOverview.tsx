import { DashboardMetrics } from '../types'
import { MetricCard } from './MetricCard'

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

function formatRate(value: number | null): string {
    if (value === null) {
        return '—'
    }

    return `${value}%`
}

export function MetricsOverview({ metrics }: { metrics: DashboardMetrics }) {
    const leadTimeValue =
        metrics.leadTime.count === 0
            ? '—'
            : formatMinutes(metrics.leadTime.average_minutes)

    const leadTimeDescription =
        metrics.leadTime.count === 0
            ? 'Немає даних для розрахунку'
            : `На основі ${metrics.leadTime.count} merge request`

    return (
        <div className="space-y-6">
            <section>
                <h2 className="mb-3 text-lg font-semibold text-gray-900">
                    Швидкість доставки
                </h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <MetricCard
                        title="Lead Time"
                        value={leadTimeValue}
                        description={leadTimeDescription}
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

            <section>
                <h2 className="mb-3 text-lg font-semibold text-gray-900">
                    Review-процес
                </h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <MetricCard
                        title="Time to First Response"
                        value={formatMinutes(metrics.timeToFirstResponseAverageMinutes)}
                        description={
                            metrics.timeToFirstResponseAverageMinutes === null
                                ? 'Немає релевантних коментарів або approve-подій'
                                : 'Середній час до першої реакції'
                        }
                    />

                    <MetricCard
                        title="Review Time"
                        value={formatMinutes(metrics.reviewTimeAverageMinutes)}
                        description={
                            metrics.reviewTimeAverageMinutes === null
                                ? 'Немає релевантних коментарів або approve-подій'
                                : 'Середня тривалість review-процесу'
                        }
                    />
                </div>
            </section>

            <section>
                <h2 className="mb-3 text-lg font-semibold text-gray-900">
                    Якість змін
                </h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <MetricCard
                        title="Rework Rate"
                        value={formatRate(metrics.reworkRateAverage)}
                        description="Середній рівень доопрацювань"
                    />
                </div>
            </section>
        </div>
    )
}