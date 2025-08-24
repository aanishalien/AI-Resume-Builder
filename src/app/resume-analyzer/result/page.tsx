"use client";
import { ScoreMeter } from "@/components/score-meter";
import { Card,CardHeader,CardTitle,CardContent, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";


type Analysis ={
    score:number
    strengths: string[]
    weakness: string[]
    improvements: string[]
}
export default function Result({file} :{file: File}){
    const [analysis, setAnalysis] = useState<Analysis |null>(null);


    useEffect(() =>{
        if (!file) return;

        async function fetchAnalysis(){
            try {
                const formData = new FormData();
                formData.append("file",file);

                const res = await fetch("http://127.0.0.1:5000/analyze-resume",{
                    method:"POST",
                    body: formData
                });

                
                const data = await res.json();
                setAnalysis(data);
            } catch (error) {
                console.error("Error fetching analysis:", error)
            }
            
        } 

        fetchAnalysis();
    }, [file]);
    

    function downloadReport(){
        if (!analysis) return
        const content = [
            `AI Resume Analysis Report`,
            "",
            "Strengths:",
            ...analysis.strengths.map((s) => `-${s}`),
            "",
            "Weaknesses:",
            ...analysis.weakness.map((w) => `- ${w}`),
            "",
            "Suggested Improvements:",
            ...analysis.improvements.map((i) => `-${i}`)
        ].join("\n");

        const blob = new Blob([content], {type: "text/plain;charset=utf-8"});
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "resume-analyisis.txt";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }

    

    return(
    <section className="container mx-auto px-4 py-8">
        <div className="mb-4">
            <h5 className="text-2xl md:text-3xl font-semibold">
                Your Resume Score
            </h5>
        </div>
        {analysis && Array.isArray(analysis) ? (
            <div className="grid gap-6 lg:grid-cols-3 mt-2">
                <Card className="border-gray-200 lg:col-span-1">
                    <CardContent className="flex flex-col items-center">
                        <ScoreMeter score={analysis.score}/>
                        <div className="w-full">
                            <Progress value={analysis.score} className="[&div]:bg-blue-600"/>
                        </div>
                        
                    </CardContent>
                </Card>

                <Card className="border-gray-200 lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Analysis Dashboard</CardTitle>
                        <CardDescription>Insights and recommendations</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        
                        <div >
                            <h6 className="font-semibold mb-1">Strengths</h6>
                            <ul className="list-disc list-inside text-gray-700">
                                {analysis.strengths.map((s , i)=>(
                                    <li key={i}>{s}</li>
                                ))}
                            </ul>
                        </div>

                        <div >
                            <h6 className="font-semibold mb-1">Weakness</h6>
                            <ul className="list-disc list-inside text-gray-700">
                                {analysis.weakness.map((w , i)=>(
                                    <li key={i}>{w}</li>
                                ))}
                            </ul>
                        </div>
                        
                        
                    </CardContent>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        <div className="w-full">
                            <h6 className="font-semibold mb-1">Suggesst the Improvements</h6>
                            <div className="flex flex-wrap gap-2 mb-3">
                                {analysis.improvements.map((imp , i)=>(
                                    <Badge key={i} variant="secondary" className="bg-blue-50 text-blue-700">{imp}</Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                    <Separator />
                    <CardContent>
                        <div className="pt-4">
                            <Button onClick={downloadReport} className="bg-blue-600 hover:bg-blue-600/90">
                                <Download className="h-4 w-4 mr-2"/>
                                Download Analysis Report
                            </Button>
                        </div>
                    </CardContent>           
                </Card>
            </div>
            
        ): (
            <p>No analysis available</p>
        )}
        
        
    </section>
    )
}