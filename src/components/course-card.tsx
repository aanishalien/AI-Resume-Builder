"use client"

import Link from "next/link"
import { Card,CardContent } from "./ui/card"
import { ExternalLink } from "lucide-react"


export function CourseCard({
    title = "Course Title",
    platform = "Platform",
    link = "#"
}:{
    title?: string
    platform?: string
    link?: string
}) {
    return (
        <Card className="border-gray-200">
            <CardContent className="py-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <div className="font-medium">{title}</div>
                        <div className="text-gray-600 text-sm">{platform}</div>
                    </div>
                    <Link
                        href={link} 
                        className="text-blue-600 hover:underline inline-flex items-center gap-1"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Visit<ExternalLink className="h-4 w-4"/>
                    </Link>

                </div>
            </CardContent>
        </Card>
    )
}

