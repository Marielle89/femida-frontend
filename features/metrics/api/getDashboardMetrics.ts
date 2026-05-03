import { httpPost } from '@/shared/api/httpClient'
import {
    DashboardMetrics,
    LeadTimeSummary,
    MetricRequest,
} from '../types'

async function postMetric<T>(url: string, body: MetricRequest): Promise<T> {
    return httpPost<T>(url, body, {
        authorized: true,
    })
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
        postMetric<unknown[]>('/metrics/cycle-time', request),
        postMetric<unknown[]>('/metrics/throughput', request),
        postMetric<unknown[]>('/metrics/time-to-first-response', request),
        postMetric<unknown[]>('/metrics/review-time', request),
        postMetric<unknown[]>('/metrics/rework-rate', request),
    ])

    return {
        leadTime,
        cycleTimeCount: cycleTime.length,
        throughputCount: throughput.length,
        timeToFirstResponseCount: timeToFirstResponse.length,
        reviewTimeCount: reviewTime.length,
        reworkRateCount: reworkRate.length,
    }
}
