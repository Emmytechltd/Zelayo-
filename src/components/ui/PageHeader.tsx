import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    description?: string;
    className?: string;
}

export function PageHeader({ title, description, className }: PageHeaderProps) {
    return (
        <div className={cn("bg-slate-900 text-white py-24 text-center", className)}>
            <div className="container mx-auto px-4">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
                {description && <p className="text-xl text-slate-300 max-w-2xl mx-auto">{description}</p>}
            </div>
        </div>
    )
}
