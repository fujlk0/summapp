export default async function HistoryItem({params}:{
    params :Promise <{id: string}>
}){
    const {id} = await params
    return (
    <div className="flex-1 bg-gray-50">
        <div className="mx-auto max-w-2xl px-4 py-12">
            <div className="space-y-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
                <h1 className="text-center text-3xl font-bold text-gray-900">
                    History item page {id}
                </h1>
            </div>
        </div>
    </div>
)
}