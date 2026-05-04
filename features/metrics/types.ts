export type MetricRequest = {
    project_id: string
    target_branch: string
}

export type LeadTimeSummary = {
    count: number
    average_minutes: number
    median_minutes: number
    min_minutes: number
    max_minutes: number
}

export type MetricItem = {
    minutes?: number
    value?: number
}

export type DashboardMetrics = {
    leadTime: LeadTimeSummary
    cycleTimeMinutes: number
    throughputCount: number
    timeToFirstResponseMinutes: number
    reviewTimeMinutes: number
    reworkRatePercent: number
}
