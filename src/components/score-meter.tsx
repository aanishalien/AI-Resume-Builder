"use client"

import { useMemo } from "react"

export function ScoreMeter({score = 75}: {score?:
number}){
    const clamp = (v: number) => Math.max(0, Math.min(100, v))
    const s = clamp(score)
    const color = useMemo(() =>{
        if (s >= 80) return "#16a34a"
        if (s >= 60) return "#2563EB"
        if (s >= 40) return "#f59e0b"
    }, [s])
    const bg = "#e5e7eb"

    return (
        <div className="flex flex-col items-center">
            <div
                aria-label={`Score ${s} out of 100`}
                role="img" 
                className="size-28 rounded-full grid place-items-center"
                style={{
                    background: `conic-gradient(${color} ${s * 3.6}deg, ${bg} 0deg)`,
                }}    
            >
                <div className="size-20 rounded-full bg-white text-gray-700 grid place-items-center text-lg font-semibold">
                    {s}
                </div>
            </div>
            <p className="mt-2 text-sm text-gray-600">/ 100</p>
        </div>
    )
}