"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function Summarize(){

    const [url, setUrl] = useState("")

    return (
    <div className="flex flex-col items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-2xl space-y-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <h1 className="text-center text-3xl font-bold text-gray-900">
                Summarize page
            </h1>         
            <div className="space-y-6">
                <div>
                    <Input value={url} onChange={(event) => setUrl(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"/>
                </div>
                
                <Button className="w-full rounded-lg bg-gray-900 px-6 py-3 text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2">
                    Summarize
                </Button>
            </div>
        </div>
    </div>
)
}