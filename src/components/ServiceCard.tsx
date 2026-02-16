import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    onBook: () => void;
    className?: string;
}

export function ServiceCard({ title, description, icon, onBook, className }: ServiceCardProps) {
    return (
        <div className={cn("bg-white overflow-hidden shadow rounded-lg border border-gray-100 transition-all hover:shadow-md", className)}>
            <div className="p-5">
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                            {icon}
                        </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                        <h3 className="text-lg font-medium text-gray-900 truncate">{title}</h3>
                        <p className="mt-1 text-sm text-gray-500 line-clamp-2">{description}</p>
                    </div>
                </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
                <div className="text-sm">
                    <button
                        onClick={onBook}
                        className="font-medium text-blue-700 hover:text-blue-900 flex items-center gap-1 transition-colors"
                    >
                        Book Now <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
