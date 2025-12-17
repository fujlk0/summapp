"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { useRouter } from 'next/navigation'

export default function Summarize(){
    const [url, setUrl] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const router = useRouter()

    const handleSummarize = async () => {
        if (!url.trim()) {
            setError("Please enter a YouTube URL")
            return
        }

        setLoading(true)
        setError("")

        try {
            const response = await fetch('http://localhost:8000/api/summarize', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ url: url })
            })

            if (!response.ok) {
                throw new Error('Failed to summarize video')
            }

            const result = await response.json()
            
            setUrl("")
            
            router.push('/history')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center bg-gray-50 px-4 py-12">
            <div className="w-full max-w-2xl space-y-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
                <h1 className="text-center text-3xl font-bold text-gray-900">
                    Summarize page
                </h1>         
                <div className="space-y-6">
                    <div>
                        <Input 
                            value={url} 
                            onChange={(event) => {
                                setUrl(event.target.value)
                                setError("")
                            }}
                            placeholder="Enter YouTube URL"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                            disabled={loading}
                        />
                    </div>
                    
                    {error && (
                        <div className="text-red-600 text-sm p-2 bg-red-50 rounded border border-red-200">
                            {error}
                        </div>
                    )}
                    
                    {loading && (
                        <div className="text-center py-2">
                            <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900"></div>
                            <p className="mt-2 text-gray-600">Summarizing video... Make urself a cup of tea brodie. We are in for a long ride.</p>
                        </div>
                    )}
                    
                    <Button 
                        className="w-full rounded-lg bg-gray-900 px-6 py-3 text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        onClick={handleSummarize}
                        disabled={loading || !url.trim()}
                    >
                        {loading ? "Processing..." : "Summarize"}
                    </Button>
                </div>
            </div>
        </div>
    )
}