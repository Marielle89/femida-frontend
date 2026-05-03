import { httpPost } from '@/shared/api/httpClient'
import { CodeRepository } from '../types'

export async function saveRepositories(
    repositories: CodeRepository[],
): Promise<void> {
    await httpPost('/code-repositories', repositories, {
        authorized: true,
    })
}
