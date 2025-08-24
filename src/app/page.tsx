import Image from "next/image";
import Link from "next/link";
import { BookOpen, Timer,MessageCircle } from "lucide-react";
import { CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-left">AI Career Platform</h1>
      <p className="block text-slate-600 leading-normal font-light mb-4">
        Build a standout resume, analyze your strengths, and get guidance from an AI mentor. Explore the tools
      </p>
      <div className="flex flex-row gap-4">
        <div className="bg-white shadow-sm border-slate-200 rounded-lg w-96 p-6">
          <div className="items-center mb-4">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-600"/> AI Resume Builder
            </CardTitle>
          </div>
          <p className="block text-slate-600 leading-normal font-light mb-4">
            Create a polished Resume with a guided multi-step form and live review
          </p>
          <div className="flex justify-center p-6 pt-2 ">
            <Link
              href="/resume-builder" 
              className="min-w-32 rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none" type="button">
              Open AI Resume Builder
            </Link>
          </div>
        </div>


        <div className="bg-white shadow-sm border-slate-200 rounded-lg w-96 p-6">
          <div className="items-center mb-4">
            <CardTitle className="flex items-center gap-2">
              <Timer className="h-5 w-5 text-blue-600"/> AI Resume Analyzer
            </CardTitle>
          </div>
          <p className="block text-slate-600 leading-normal font-light mb-4">
            Upload your resume to see score, strengths, weakness, and improvements
          </p>
          <div className="flex justify-center p-6 pt-2 ">
            <Link
              href="/resume-analyzer" 
              className="min-w-32 rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none" type="button">
              Open AI Resume Analyzer
            </Link>
          </div>
        </div>


        <div className="bg-white shadow-sm border-slate-200 rounded-lg w-96 p-6">
          <div className="items-center mb-4">
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-blue-600"/> AI Mentor Guide
            </CardTitle>
          </div>
          <p className="block text-slate-600 leading-normal font-light mb-4">
            Chat with an AI mentor and follow a tailored learning plan.
          </p>

          <div className="flex justify-center p-6 pt-2 ">
            <Link
              href="/mentor-guider" 
              className="min-w-32 rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none" type="button">
              Open AI Mentor Guide
            </Link>
          </div>
        </div>
      </div>
      
    </div>
  );
}
