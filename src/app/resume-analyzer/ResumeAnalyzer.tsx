"use client";

import { Card,CardHeader,CardTitle,CardContent } from "@/components/ui/card"
import { SetStateAction, useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { File,UploadCloud,X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";

interface FileUploadProgess {
    progress: number;
    file: File;
}

const PdfColor = {
    bgColor: "bg-blue-400",
    fillColor: "fill-blue-400",
}

export default function ResumeAnalyzer({
    onFileUpload,
    setParsedText,
    maxSize,
}:{
    onFileUpload: (file: File) => void;
    setParsedText: (text: string) => void;
    maxSize: number;
}){

    const [filesToUpload, setFilesToUpload] = useState<FileUploadProgess[]>([]);
    const router = useRouter();

    const handleFileChange = (event: { target: { files: SetStateAction<FileUploadProgess[]>[]; }; }) =>{
        setFilesToUpload(event.target.files[0]);
    };

    const getFileIconAndColor =(file:File) => {
        if(file.type.includes("pdf")){
            return {
                icon: <File size={40} className={PdfColor.fillColor}/>,
                color: PdfColor.bgColor
            }
        }

        return null;
    };

    const removeFile = (file: File) =>{
        setFilesToUpload((prevUploadProgress) =>{
            return prevUploadProgress.filter((item) => item.file !== file);
        })
    };


    const uploadFileToApi = async (file: File) =>{
        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("/api/parse-data",{
                method:"POST",
                body:formData
            });
            
            
            if(!response.ok){
                throw new Error("Failed to upload file");
            }

            const parsedText = await response.text();
            setParsedText(parsedText);
            
            router.push("/resume-analyzer/result");
        } catch(error) {
            toast.error("Upload Failed",{
                description: (error as Error).message,
            });
        }
    };

    const onDrop = useCallback(
        async (acceptedFiles: File[]) =>{
            if (acceptedFiles.length > 1) {
                toast.error("Upload Failed: Please upload only one PDF file.")
                return;
            }

            const file = acceptedFiles[0];
            setFilesToUpload([{file, progress: 100}]);
            onFileUpload(file);
            await uploadFileToApi(file);
        },
        [onFileUpload]
    );

    const {getRootProps, getInputProps} = useDropzone({
        onDrop,
        accept:{
            "application/pdf": [".pdf"],

        },
        maxSize: maxSize
    })

    return(
        <section className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-left">AI Resume Analyzer</h1>
                <p className="block text-slate-600 leading-normal font-light mb-4">
                    Build a standout resume, analyze your strengths, and get guidance from an AI mentor. Explore the tools
                </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2 ">
                <Card  className="border rounded-md p-4 items-center">
                    <div className="flex  mb-4">
                        <h5 className="ml-3 text-slate-800 text-xl font-semibold">
                            AI Resume Analyzer
                        </h5>
                    </div>
                    <div>
                        <div>
                            <label {...getRootProps()}
                             className="relative flex flex-col items-center justify-center w-full py-6 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                            >
                                <div className="text-center">
                                    <div className="border p-2 rounded-md max-w-min mx-auto">
                                        <UploadCloud size={20}/>
                                    </div>
                                    <p className="mt-2 text-sm text-gray-600">
                                        <span className="font-semibold">Drag and Drop PDF Files</span>
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Click to upload files(Upload your Resume)
                                    </p>
                                </div>
                            </label>
                            <Input
                                {...getInputProps()}
                                id="dropzone-file"
                                accept="application/pdf"
                                type="file"
                                className="hidden"
                            />
                        </div>

                        {filesToUpload.length > 0 &&(
                            <div>
                                <ScrollArea className="h-40">
                                    <p className="font-medium my-2 mt-6 text-muted-foreground text-sm">
                                        Files to upload
                                    </p>
                                    <div className="space-y-2 pr-3">
                                        {filesToUpload.map((fileUploadProgess) =>{
                                            return (
                                                <div
                                                    key={fileUploadProgess.file.lastModified} 
                                                    className="flex justify-between gap-2 rounded-lg overflow-hidden border border-slate-100 group hover:pr-0 pr-2"
                                                >
                                                    <div className="flex items-center flex-1 p-2">
                                                        <div className="text-white">
                                                            {getFileIconAndColor(fileUploadProgess.file)?.icon}
                                                        </div>
                                                        <div className="w-full ml-2 space-y-1">
                                                            <div className="text-sm flex justify-between">
                                                                <p className="text-muted-foreground">
                                                                    {fileUploadProgess.file.name.slice(0, 25)}
                                                                </p>
                                                                <span className="text-xs">
                                                                    {fileUploadProgess.progress}%
                                                                </span>
                                                            </div>
                                                            <Progress 
                                                                value={fileUploadProgess.progress}
                                                                className={
                                                                    getFileIconAndColor(fileUploadProgess.file)?.color
                                                                }
                                                            />
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFile(fileUploadProgess.file)}
                                                        className="bg-red-500 text-white transition-all items-center justify-center cursor-pointer px-2 hidden group-hover:flex"
                                                    >
                                                        <X size={20}/>

                                                    </button>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </ScrollArea>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </section>
    )
}