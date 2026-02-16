import Link from "next/link";
import { Wrench } from "lucide-react";

export function Navbar() {
    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <Link href="/" className="flex items-center gap-2">
                                <Wrench className="h-8 w-8 text-blue-600" />
                                <span className="font-bold text-xl tracking-tight text-gray-900">
                                    AS Tech Buddy
                                </span>
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <Link
                            href="/admin"
                            className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            Admin Login
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
