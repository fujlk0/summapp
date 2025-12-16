import Link from "next/link"

export const Header = () => {
    return (
        <header className="sticky top-0 z-50 border-b border-gray-300 bg-gray-50 px-6 py-4">
            <nav className="mx-auto flex max-w-4xl items-center justify-center">
                <div className="flex items-center gap-12">                    
                    <div className="flex gap-8">
                        <Link href="/summarize"
                            className="text-sm font-medium text-red-900 no-underline transition-colors">
                            New summary
                        </Link>
                        <Link href="/history"
                            className="text-sm font-medium text-red-900 no-underline transition-colors">
                            History
                        </Link>
                        <Link href="/history/testId"
                            className="text-sm font-medium text-red-900 no-underline transition-colors">
                            History Item
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    )
}