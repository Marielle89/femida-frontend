import { httpPost } from '@/shared/api/httpClient'
import {
    DashboardMetrics,
    LeadTimeSummary,
    MetricRequest,
    MinutesMetric,
    ReworkRateMetric,
} from '../types'

async function postMetric<T>(url: string, body: MetricRequest): Promise<T> {
    return httpPost<T>(url, body, {
        authorized: true,
    })
}

function extractMinutes(metric: MinutesMetric): number | null {
    for (const [key, value] of Object.entries(metric)) {
        if (key.endsWith('_minutes') && typeof value === 'number') {
            return value
        }
    }

    return null
}

function average(values: number[]): number | null {
    if (values.length === 0) {
        return null
    }

    return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
}

function averageMinutes(metrics: MinutesMetric[]): number | null {
    const values = metrics
        .map(extractMinutes)
        .filter((value): value is number => value !== null)

    return average(values)
}

function averageReworkRate(metrics: ReworkRateMetric[]): number | null {
    const values = metrics
        .map((metric) => {
            if (typeof metric.rework_rate_percent === 'number') {
                return metric.rework_rate_percent
            }

            if (typeof metric.rework_rate === 'number') {
                return metric.rework_rate
            }

            if (typeof metric.value === 'number') {
                return metric.value
            }

            return null
        })
        .filter((value): value is number => value !== null)

    return average(values)
}

export async function getDashboardMetrics(
    request: MetricRequest,
): Promise<DashboardMetrics> {
    const [
        leadTime,
        cycleTime,
        throughput,
        timeToFirstResponse,
        reviewTime,
        reworkRate,
    ] = await Promise.all([
        postMetric<LeadTimeSummary>('/metrics/lead-time/summary', request),
        postMetric<MinutesMetric[]>('/metrics/cycle-time', request),
        postMetric<unknown[]>('/metrics/throughput', request),
        postMetric<MinutesMetric[]>('/metrics/time-to-first-response', request),
        postMetric<MinutesMetric[]>('/metrics/review-time', request),
        postMetric<ReworkRateMetric[]>('/metrics/rework-rate', request),
    ])

    return {
        leadTime,
        cycleTimeAverageMinutes: averageMinutes(cycleTime),
        throughputCount: throughput.length,
        timeToFirstResponseAverageMinutes: averageMinutes(timeToFirstResponse),
        reviewTimeAverageMinutes: averageMinutes(reviewTime),
        reworkRateAverage: averageReworkRate(reworkRate),
    }
}