export type CodeRepository = {
    id: string
    provider: string
    external_id: string
    name: string
    full_path: string
    web_url: string
    is_archived: boolean
}

export type DiscoverRepositoriesRequest = {
    namespace: string
}
