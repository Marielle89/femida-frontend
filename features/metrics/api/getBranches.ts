import { httpGet } from '@/shared/api/httpClient'

export async function getBranches(projectId: string): Promise<string[]> {
    return httpGet<string[]>(`/metrics/branches?project_id=${projectId}`, {
        authorized: true,
    })
}
