import { httpPost } from '@/shared/api/httpClient'
import {
    DashboardMetrics,
    LeadTimeSummary,
    MetricRequest,
} from '../types'

type CycleTimeMetric = {
    merge_request_id: string
    project_id: string
    cycle_time_minutes: number
}

type ThroughputMetric = {
    merge_request_id: string
    project_id: string
    merged_at: string
}

type TimeToFirstResponseMetric = {
    merge_request_id: string
    project_id: string
    first_response_at: string
    time_to_first_response_minutes: number
}

type ReviewTimeMetric = {
    merge_request_id: string
    project_id: string
    review_time_minutes: number
}

type ReworkRateMetric = {
    merge_request_id: string
    project_id: string
    rework_rate_percent: number
}

async function postMetric<T>(url: string, body: MetricRequest): Promise<T> {
    return httpPost<T>(url, body, {
        authorized: true,
    })
}

function average(values: number[]): number {
    if (values.length === 0) {
        return 0
    }

    return Math.round(
        values.reduce((sum, value) => sum + value, 0) / values.length,
    )
}

export async function getDashboardMetrics(
    request: MetricRequest,
): Promise<DashboardMetrics> {
    const leadTime = await postMetric<LeadTimeSummary>(
        '/metrics/lead-time/summary',
        request,
    )

    const cycleTime = await postMetric<CycleTimeMetric[]>(
        '/metrics/cycle-time',
        request,
    )

    const throughput = await postMetric<ThroughputMetric[]>(
        '/metrics/throughput',
        request,
    )

    const timeToFirstResponse = await postMetric<TimeToFirstResponseMetric[]>(
        '/metrics/time-to-first-response',
        request,
    )

    const reviewTime = await postMetric<ReviewTimeMetric[]>(
        '/metrics/review-time',
        request,
    )

    const reworkRate = await postMetric<ReworkRateMetric[]>(
        '/metrics/rework-rate',
        request,
    )
    console.log('timeToFirstResponse RAW:', timeToFirstResponse)
    console.log(
        'mapped:',
        timeToFirstResponse.map(item => item.time_to_first_response_minutes)
    )
    return {
        leadTime,

        cycleTimeMinutes: average(
            cycleTime.map((item) => item.cycle_time_minutes),
        ),

        throughputCount: throughput.length,

        timeToFirstResponseMinutes: average(
            timeToFirstResponse.map(
                (item) => item.time_to_first_response_minutes,
            ),
        ),

        reviewTimeMinutes: average(
            reviewTime.map((item) => item.review_time_minutes),
        ),

        reworkRatePercent: average(
            reworkRate.map((item) => item.rework_rate_percent),
        ),
    }
}