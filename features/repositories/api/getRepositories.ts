import { httpGet } from '@/shared/api/httpClient'

export type CodeRepository = {
    id: string
    provider: string
    external_id: string
    name: string
    full_path: string
    web_url: string
    is_archived: boolean
}

export async function getRepositories(): Promise<CodeRepository[]> {
    return httpGet<CodeRepository[]>('/code-repositories', {
        authorized: true,
    })
}
