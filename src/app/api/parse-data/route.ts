import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import { v4 as uuidv4 } from "uuid";

import { error } from "console";
import os from "os";
import path from "path";

const PDFParser = require("pdf2json")

export async function POST(req:NextRequest){
    try {
        const formData = await req.formData();
        const uploadedFiles = formData.getAll("file");

        if(!uploadedFiles || uploadedFiles.length === 0){
            return new NextResponse("No files found", {status: 404});
        }

        const uploadedFile = uploadedFiles[0];

        if(!(uploadedFile instanceof File)){
            return new NextResponse("Invalid file formate", {status:400});
        }

        const fileName = uuidv4();
        const tempDir = os.tmpdir()
        const temFilePath = path.join(tempDir,`${fileName}.pdf`);
        const fileBuffer = Buffer.from(await uploadedFile.arrayBuffer());
        await fs.writeFile(temFilePath, fileBuffer);

        const pdfParser = new PDFParser();

        const parsedText = await new Promise<string>((resolve, reject) =>{
            pdfParser.on("pdfParser_dataReady", () => {
                const text = pdfParser.getRawTextContent();
                resolve(text);
            })
            pdfParser.on("pdfParser_dataError", reject);
            pdfParser.loadPDF(temFilePath);
        })
        return NextResponse.json({fileName, parsedText});

    } catch (error: any){
        console.error("Error parsing PDF:", error);
        return new NextResponse("Failed to parse PDF",{status:500})
    }

}