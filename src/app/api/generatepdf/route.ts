import puppeteer from "puppeteer"
import type { NextRequest } from "next/server"
import { NextResponse } from "next/server";

export async function POST(req:NextRequest){
    const {html} = await req.json();

    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(html);

    const pdfBuffer = await page.pdf({format: "A4"});
    await browser.close();

    const arrayBuffer = new Uint8Array(pdfBuffer).buffer;
    
    return new NextResponse(
        new Blob([arrayBuffer],{type: "application/pdf"}),
        {
        headers:{
            "Content-Type": "application/pdf",
            "Content-Disposition":'attachment; filename="resume.pdf"',
        },
    });
}