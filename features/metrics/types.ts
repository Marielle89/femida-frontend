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

export type MinutesMetric = {
  [key: string]: unknown
}

export type ReworkRateMetric = {
  rework_rate?: number
  rework_rate_percent?: number
  value?: number
}

export type DashboardMetrics = {
  leadTime: LeadTimeSummary
  cycleTimeAverageMinutes: number | null
  throughputCount: number
  timeToFirstResponseAverageMinutes: number | null
  reviewTimeAverageMinutes: number | null
  reworkRateAverage: number | null
}
