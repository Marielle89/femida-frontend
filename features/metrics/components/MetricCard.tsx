type Props = {
    title: string
    value: string | number
    description?: string
}

export function MetricCard({ title, value, description }: Props) {
    return (
        <div className="rounded-lg bg-white p-5 shadow-sm border">
            <p className="text-sm text-gray-500">{title}</p>

            <p className="mt-2 text-2xl font-semibold text-gray-900">
                {value}
            </p>

            {description && (
                <p className="mt-1 text-xs text-gray-400">
                    {description}
                </p>
            )}
        </div>
    )
}
