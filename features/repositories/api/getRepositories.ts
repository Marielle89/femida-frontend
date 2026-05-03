import { httpGet } from '@/shared/api/httpClient'
import { CodeRepository } from '../types'

export async function getRepositories(): Promise<CodeRepository[]> {
    return httpGet<CodeRepository[]>('/code-repositories', {
        authorized: true,
    })
}