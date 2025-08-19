"use client";

import ResumeAnalyzer from "./ResumeAnalyzer";

export default function ResumeAnalyzerPage(){
    const handleFileUpload = (file: File) =>{
        console.log("File uploaded:", file);
    };

    const handleSetParsedText = (text: string) =>{
        console.log("Parsed text:", text)
    }

    return (
        <ResumeAnalyzer
            onFileUpload={handleFileUpload}
            setParsedText={handleSetParsedText}
            maxSize={5 * 1024 * 1024}
        />
    )
}