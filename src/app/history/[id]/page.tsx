export default async function historyItem({params}:{
    params :Promise <{id: string}>
}){
    const {id} = await params
    return <div>History item page {id}</div>
}