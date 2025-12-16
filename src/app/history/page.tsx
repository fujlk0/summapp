import { Button } from "@/components/ui/button";

export default function History(){
    return (
    <div className="flex-1 bg-gray-50">
        <div className="mx-auto max-w-2xl px-4 py-12">
            <div className="space-y-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
                <h1 className="text-center text-3xl font-bold text-gray-900">
                    History page
                </h1>
                
                <div className="space-y-6">
                    <Button className="w-full rounded-lg bg-gray-900 px-6 py-3 text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2">
                        Simple button that does stuff YAY
                    </Button>
                </div>
            </div>
        </div>
    </div>
)
}