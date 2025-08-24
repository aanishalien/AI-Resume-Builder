"use client"

import { cn } from "@/lib/utils"

export function ChatBubble({
    role =  "assistant",
    content ="",
}:{
    role?:"user" | "assistant"
    content?:string
}){
    const isUser = role === "user"
    return (
        <div className={cn("flex", isUser ? "justify-end" :"justify-start")}>
            <div className={cn("max-w-[85%] rounded-2xl px-4 py-2 text-sm", isUser ? "bg-blue-600 text-white rounded-br-sm": "bg-gray-100 text-gray-800 rounded-bl-sm",

            )}>
                {content}
            </div>
        </div>
    )
}