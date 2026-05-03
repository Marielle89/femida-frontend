import { httpPost } from '@/shared/api/httpClient'
import { CodeRepository, DiscoverRepositoriesRequest } from '../types'

export async function discoverRepositories(
    data: DiscoverRepositoriesRequest,
): Promise<CodeRepository[]> {
    return httpPost<CodeRepository[]>('/code-repositories/discover', data, {
        authorized: true,
    })
}
