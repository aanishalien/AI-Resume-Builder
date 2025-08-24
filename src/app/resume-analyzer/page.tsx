"use client";

import { useState } from "react";
import ResumeAnalyzer from "./ResumeAnalyzer";
import Result from "./result/page";


export default function ResumeAnalyzerPage(){
    const handleFileUpload = (file: File) =>{
        console.log("File uploaded:", file);
    };

    const handleSetParsedText = (text: string) =>{
        console.log("Parsed text:", text)
    }
    const [file, setFile] = useState<File | null>(null);

    return (
        <>
            {!file ? (
                <ResumeAnalyzer
                    onFileUpload={(uploadedFile) => setFile(uploadedFile)}
                    setParsedText={() => {}}
                    maxSize={5 * 1024 * 1024}
                />
            ):(
                <Result file={file}/>
            )}
            
        </>
        
    )
}