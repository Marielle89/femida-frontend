import { DashboardMetrics } from '../types'
import { MetricCard } from './MetricCard'

type Props = {
    metrics: DashboardMetrics
}

export function MetricsOverview({ metrics }: Props) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricCard
                title="Lead Time"
                value={`${metrics.leadTime.average_minutes} хв`}
                description={`median: ${metrics.leadTime.median_minutes} хв`}
            />

            <MetricCard
                title="Cycle Time"
                value={metrics.cycleTimeMinutes}
                description="Кількість MR у вибірці"
            />

            <MetricCard
                title="Throughput"
                value={metrics.throughputCount}
                description="Кількість доставлених змін"
            />

            <MetricCard
                title="Time to First Response"
                value={metrics.timeToFirstResponseMinutes}
                description="MR з першою реакцією"
            />

            <MetricCard
                title="Review Time"
                value={metrics.reviewTimeMinutes}
                description="MR з review time"
            />

            <MetricCard
                title="Rework Rate"
                value={metrics.reworkRatePercent}
                description="MR з rework метрикою"
            />
        </div>
    )
}
