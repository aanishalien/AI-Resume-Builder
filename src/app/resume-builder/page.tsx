"use client";

import { useRef, useState } from "react"
import Link from "next/link";
import {Card,CardHeader,CardTitle,CardContent,CardDescription} from '@/components/ui/card'
import {Label} from '@/components/ui/label'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check,Plus, Trash } from "lucide-react";
import {Separator} from "@/components/ui/separator"
import dynamic from "next/dynamic";

const RichTextEditor = dynamic(() => import('@/components/RichTextEditor'),{
    ssr: false
})

//Define the RichTextEditorHandle type
type RichTextEditorHandle = {
    getContent: () => string;
}


type Education = {
    id:number,
    certificatelevel:string,
    collegename:string,
    collegelocation: string,
    collegeeducation:string,
    collegeeducationstartdate:string,
    collegeeducationenddate:string,
    educationdescription:string
};

const steps = ["Personal Details", "Educations", "Work Experience" , "Projects","Skills & Achievements", "Review & Generate"]
export default function MentorGuide(){
    const [step, setStep ] = useState(0);
    const editorRef = useRef<RichTextEditorHandle>(null); //Ref for RichTextEditor
    const [editorContent, setEditorContent] = useState<string>('');

    const handleGetContent = () =>{
        if (editorRef.current){
            const content = editorRef.current.getContent();
            setEditorContent(content);
        }
    }

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        linkedIn:"",
        link:"",
        portfolio:"",
        education:[{
            id:1,
            collegename:"",
            collegelocation: "",
            major:"",
            startdate:"",
            enddate:"",
            educationdescription:"",
            gpa:""
        }],
        
        workexperience:[
            {
                id:1,
                jobtitle:'',
                company:'',
                duration:'',
                description:'',
                link:'',
            }
        ],
        projects:[
            {
                id:1,
                title:'',
                description:'',
                link:'',
                source_code:'',
                skill:''
            }
        ],
        skills:"",

        
    })

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData((prev) => ({...prev, [name]: value}));
    }

    const handleEducationChange = (id: number, field: string, value: string) =>{
        setFormData({
            ...formData,
            education: formData.education.map((edu) => (edu.id === id ? {...edu, [field]: value}: edu)),
        })
    }

    const addEducation =() => {
        const newId = Math.max(0, ...formData.education.map((edu) => edu.id)) + 1
        setFormData({
            ...formData,
            education: [
                ...formData.education,
                {
                    id: newId,
                    collegename:"",
                    collegelocation: "",
                    major:"",
                    startdate:"",
                    enddate:"",
                    educationdescription:"",
                    gpa:""
                }
            ],
        })
    }

    const removeEducation = (id: number) =>{
        setFormData({
            ...formData,
            education: formData.education.filter((edu) => edu.id !== id)

        })
    }

    

    const handleProject = (id: number, field: string, value: string) =>{
        setFormData({
            ...formData,
            projects: formData.projects.map((prj) => (prj.id === id ? {...prj, [field]: value}: prj)),
        })
    }

    const addProject = () =>{
        const newId = Math.max(0, ...formData.projects.map((prj) => prj.id)) + 1
        setFormData({
            ...formData,
            projects: [
                ...formData.projects,
                {
                    id:newId,
                    title:'',
                    description:'',
                    link:'',
                    source_code:'',
                    skill:''
                }
            ],
        })
    }

    const removeProject = (id: number) =>{
        setFormData({
            ...formData,
            projects: formData.projects.filter((exp) => exp.id !== id)

        })
    }

    const handleWorkExperience = (id: number, field: string, value: string) =>{
        setFormData({
            ...formData,
            workexperience: formData.workexperience.map((exp) => (exp.id === id ? {...exp, [field]: value}: exp)),
        })
    }

    const addWorkExperience = () =>{
        const newId = Math.max(0, ...formData.workexperience.map((exp) => exp.id)) + 1
        setFormData({
            ...formData,
            workexperience: [
                ...formData.workexperience,
                {
                    id: newId,
                    jobtitle:'',
                    company:'',
                    duration:'',
                    description:'',
                    link:''
                }
            ],
        })
    }

    const removeWorkExperience = (id: number) =>{
        setFormData({
            ...formData,
            workexperience: formData.workexperience.filter((exp) => exp.id !== id)

        })
    }

    const handleGenerate = async () => {
        if (resumeRef.current){
            const html = resumeRef.current.innerHTML;
            const res = await fetch("/api/generatepdf",{
                method: "POST",
                headers: {"Content-Type":"application/json" },
                body: JSON.stringify({html}),
            })

            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "resume.pdf";
            link.click();
        }
    }

    const resumeRef = useRef<HTMLDivElement>(null);

    return(
    <section className="container mx-auto px-4 py-8">
        <div className="mb-6">
            <h1 className="text-3xl font-bold text-left">AI Career Platform</h1>
            <p className="block text-slate-600 leading-normal font-light mb-4">
                Build a standout resume, analyze your strengths, and get guidance from an AI mentor. Explore the tools
            </p>
        </div>
        
        <div className="mb-6">
            <ol className="flex flex-wrap items-center gap-4">
                {steps.map((label, idx) => {
                    const active = idx === step
                    const completed = idx < step

                    return (
                        <li key={label} className="flex items-center gap-4">
                            <span
                                className={[
                                    "size-7 rounded-full flex items-center justify-center text-xs font-medium",
                                    completed
                                        ? "bg-blue-600 text-white"
                                        : active
                                            ? "border-2 border-blue-600 text-blue-600"
                                            : "border border-gray-300 text-gray-600"
                                ].join(" ")}
                                aria-current={active ? "step" : undefined}
                            >
                                {completed ? <Check className="h-4 w-4"/> : idx + 1}
                            </span>    
                            <span className={active ? "text-blue-600 font-medium" : "text-gray-600"}>{label}</span>
                            {idx < steps.length - 1 && <Separator orientation="vertical" className="mx-2 h-6 hidden sm:block"/>}
                        </li>
                    )
                })}        
            </ol>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
            <Card  className="border rounded-md p-4">
                <CardHeader>
                    <CardTitle>{steps[step]}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                    {/* Personal Information Form */}
                    {step === 0 &&(
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label className="block text-gray-700 text-sm font-bold mb-2">FullName:</Label>
                                <Input type="text" name="fullName" placeholder="Full Name" className="border rounded-md p-2 w-full" value={formData.fullName} onChange={handleChange}/>
                            </div>
                            <div className="grid gap-2 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label className="block text-gray-700 text-sm font-bold mb-2">Email:</Label>
                                    <Input type="text" name="email" placeholder="Email" className="border rounded-md p-2 w-full" value={formData.email} onChange={handleChange}/>
                                </div>
                                
                            </div>
                            <div className="grid gap-2">
                                <Label className="block text-gray-700 text-sm font-bold mb-2">Phone:</Label>
                                <Input type="text" name="Phone" placeholder="Phone" className="border rounded-md p-2 w-full" value={formData.phone} onChange={handleChange}/>
                            </div>
                            <div className="grid gap-2">
                                <Label className="block text-gray-700 text-sm font-bold mb-2">Link:</Label>
                                <Input type="text" name="link" placeholder="Link" className="border rounded-md p-2 w-full" value={formData.link} onChange={handleChange}/>
                            </div>

                            <div className="grid gap-2">
                                <Label className="block text-gray-700 text-sm font-bold mb-2">Portfolio:</Label>
                                <Input type="text" name="portfolio" placeholder="Portfolio" className="border rounded-md p-2 w-full" value={formData.portfolio} onChange={handleChange}/>
                            </div>

                            
                            
                        </div>
                    )}
                    {/* Education Form */}
                    {step === 1 &&(
                        <div className="grid gap-4">
                            {formData.education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Institution:</Label>
                                        <Input type="text" name="collegename" placeholder="collegename" className="border rounded-md p-2 w-full" value={edu.collegename} onChange={(e) => handleEducationChange(edu.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Major:</Label>
                                        <Input type="text" name="major" placeholder="Major" className="border rounded-md p-2 w-full" value={edu.major} onChange={(e) => handleEducationChange(edu.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Start:</Label>
                                        <Input type="text" name="startdate" placeholder="Start" className="border rounded-md p-2 w-full" value={edu.startdate} onChange={(e) => handleEducationChange(edu.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">End:</Label>
                                        <Input type="text" name="enddate" placeholder="End" className="border rounded-md p-2 w-full" value={edu.enddate} onChange={(e) => handleEducationChange(edu.id, e.target.name, e.target.value)}/>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Education Description:</Label>
                                        <Input type="text" name="educationdescription" placeholder="Education Description" className="border rounded-md p-2 w-full" value={edu.educationdescription} onChange={(e) => handleEducationChange(edu.id, e.target.name, e.target.value)}/>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">GPA:</Label>
                                        <Input type="text" name="gpa" placeholder="GPA" className="border rounded-md p-2 w-full" value={edu.gpa} onChange={(e) => handleEducationChange(edu.id, e.target.name, e.target.value)}/>
                                    </div>

                                    <div className="flex justify-between p-2">
                                        {formData.education.length > 1 &&(
                                            <Button
                                                type="button"
                                                onClick={() => removeEducation(edu.id)}
                                                className="bg-[#ffa3a3] border-none rounded-[2px] p-[12px] hover:text-[#ffffff] transition-colors"
                                            >
                                                <Trash className="font-bold" size={18}/>
                                            </Button>
                                        )}
                                        <Button
                                            type="button"
                                            className="ml-auto bg-[#007CFF] w-[150px]  flex items-center justify-center p-[8px] mt-[8px] mb-[8px] text-[#ffffFF] outline-none font-medium rounded-[8px] border-none hover:bg-[#0057B3] text-[#ffffff] transition-colors hover:bg-[#0057B3] transition-colors flex items-center"
                                        >
                                            <Check size={18} className="mr-1" />
                                            Done
                                        </Button>
                                    </div>
                                </div>
                            ))}
                            

                            <Button
                                type="button"
                                onClick={addEducation}
                                className="flex items-center bg-[#ffffff] p-[10px] rounded-[8px] border-[#007CFF] text-[#007CFF] hover:bg-[#0057B3] hover:text-[#ffffff] transition-colors"
                            >
                                <Plus size={18} className="mr-1"/>
                            </Button>

                            

                            
                        </div>

                        
                    )}
                    
                
                
                    {/* Work Experience Form */}
                    {step === 2 &&(
                        <div className="grid gap-4">
                            {formData.workexperience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Job Title:</Label>
                                        <Input type="text" name="jobtitle" placeholder="Job Title" className="border rounded-md p-2 w-full" value={exp.jobtitle} onChange={(e) => handleWorkExperience(exp.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Company:</Label>
                                        <Input type="text" name="company" placeholder="company" className="border rounded-md p-2 w-full" value={exp.company} onChange={(e) => handleWorkExperience(exp.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Duration:</Label>
                                        <Input type="text" name="duration" placeholder="Start" className="border rounded-md p-2 w-full" value={exp.duration} onChange={(e) => handleWorkExperience(exp.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Description:</Label>
                                        <Input type="text" name="description" placeholder="Description" className="border rounded-md p-2 w-full" value={exp.description} onChange={(e) => handleWorkExperience(exp.id, e.target.name, e.target.value)}/>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Link:</Label>
                                        <Input type="text" name="link" placeholder="Link" className="border rounded-md p-2 w-full" value={exp.link} onChange={(e) => handleWorkExperience(exp.id, e.target.name, e.target.value)}/>
                                    </div>

                                    

                                    <div className="flex justify-between p-2">
                                        {formData.workexperience.length > 1 &&(
                                            <Button
                                                type="button"
                                                onClick={() => removeWorkExperience(exp.id)}
                                                className="bg-[#ffa3a3] border-none rounded-[2px] p-[12px] hover:text-[#ffffff] transition-colors"
                                            >
                                                <Trash className="font-bold" size={18}/>
                                            </Button>
                                        )}
                                        <Button
                                            type="button"
                                            className="ml-auto bg-[#007CFF] w-[150px]  flex items-center justify-center p-[8px] mt-[8px] mb-[8px] text-[#ffffFF] outline-none font-medium rounded-[8px] border-none hover:bg-[#0057B3] text-[#ffffff] transition-colors hover:bg-[#0057B3] transition-colors flex items-center"
                                        >
                                            <Check size={18} className="mr-1" />
                                            Done
                                        </Button>
                                    </div>
                                </div>
                            ))}
                            

                            <Button
                                type="button"
                                onClick={addWorkExperience}
                                className="flex items-center bg-[#ffffff] p-[10px] rounded-[8px] border-[#007CFF] text-[#007CFF] hover:bg-[#0057B3] hover:text-[#ffffff] transition-colors"
                            >
                                <Plus size={18} className="mr-1"/>
                            </Button>

                            

                            
                        </div>
                    )}
                    

                    {/* Project Form */}
                    {step === 3 &&(
                        <div className="grid gap-4">
                            {formData.projects.map((prj) => (
                                <div key={prj.id}>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Project Title:</Label>
                                        <Input type="text" name="title" placeholder="Project Title" className="border rounded-md p-2 w-full" value={prj.title} onChange={(e) => handleProject(prj.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Description</Label>
                                        <Input type="text" name="description" placeholder="Description" className="border rounded-md p-2 w-full" value={prj.description} onChange={(e) => handleProject(prj.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Link</Label>
                                        <Input type="text" name="link" placeholder="Link" className="border rounded-md p-2 w-full" value={prj.link} onChange={(e) => handleProject(prj.id, e.target.name, e.target.value)}/>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Source Code</Label>
                                        <Input type="text" name="source_code" placeholder="Source Code" className="border rounded-md p-2 w-full" value={prj.source_code} onChange={(e) => handleProject(prj.id, e.target.name, e.target.value)}/>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label className="block text-gray-700 text-sm font-bold mb-2">Skill</Label>
                                        <Input type="text" name="skill" placeholder="Skill" className="border rounded-md p-2 w-full" value={prj.skill} onChange={(e) => handleProject(prj.id, e.target.name, e.target.value)}/>
                                    </div>

                                    

                                    

                                    <div className="flex justify-between p-2">
                                        {formData.projects.length > 1 &&(
                                            <Button
                                                type="button"
                                                onClick={() => removeProject(prj.id)}
                                                className="bg-[#ffa3a3] border-none rounded-[2px] p-[12px] hover:text-[#ffffff] transition-colors"
                                            >
                                                <Trash className="font-bold" size={18}/>
                                            </Button>
                                        )}
                                        <Button
                                            type="button"
                                            className="ml-auto bg-[#007CFF] w-[150px]  flex items-center justify-center p-[8px] mt-[8px] mb-[8px] text-[#ffffFF] outline-none font-medium rounded-[8px] border-none hover:bg-[#0057B3] text-[#ffffff] transition-colors hover:bg-[#0057B3] transition-colors flex items-center"
                                        >
                                            <Check size={18} className="mr-1" />
                                            Done
                                        </Button>
                                    </div>
                                </div>
                            ))}
                            

                            <Button
                                type="button"
                                onClick={addProject}
                                className="flex items-center bg-[#ffffff] p-[10px] rounded-[8px] border-[#007CFF] text-[#007CFF] hover:bg-[#0057B3] hover:text-[#ffffff] transition-colors"
                            >
                                <Plus size={18} className="mr-1"/>
                            </Button>

                            

                            
                        </div>
                    )}

                    {/* Skills Form */}
                    {step === 4 &&(
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label className="block text-gray-700 text-sm font-bold mb-2">Skills</Label>
                                <Input type="text" name="skills" placeholder="Skills" className="border rounded-md p-2 w-full" value={formData.skills} onChange={handleChange}/>
                            </div>
                        </div>
                    )}

                    <div className="flex  gap-4">
                        <Button
                            onClick={() => setStep(step - 1)}
                            className="ng-blue-600 hover:bg-blue-600/90"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={() => setStep(step + 1)}
                            className="ng-blue-600 hover:bg-blue-600/90"
                        >
                            Next
                        </Button>
                    </div>
                    {step === 5 &&(
                        <div className="grid gap-4">
                        <Button
                            onClick={handleGenerate}
                            className="ng-blue-600 hover:bg-blue-600/90"
                        >
                            Generator
                        </Button>
                        </div>
                    )}
                    
                </CardContent>
                
            </Card>
            
            <Card ref={resumeRef} className="border rounded-md p-4">
                
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">{formData.fullName || "Your Name"}</CardTitle>
                    <CardDescription className="text-gray-700 text-sm">
                        {[formData.email, formData.phone, formData.link, formData.linkedIn, formData.portfolio].filter(Boolean).join(" • ") ||
                            "email@gmail.com • +94 000 000 000 • Link • LinkedIn • Portfolio"}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <article className="space-y-6 text-sm">
                        
                        {formData.education.length > 0 && (
                            <section>
                                <h3 className="font-semibold text-blue-600 uppercase tracking-wide text-sm">Education</h3>
                                {formData.education.map((edu, index) =>(
                                    <div key={edu.id} className="mb-3">
                                        <div className="flex flex-row justify-between">
                                            <p className="font-semibold">{edu.collegename || "College Name"}</p>
                                            <p className="text-gray-600">
                                            {edu.startdate || "Start Date"} - {edu.enddate || "End Date"}
                                            </p>
                                            
                                        </div>
                                        
                                        <p className="italic">{edu.major || "Major"}</p>
                                        
                                        <ul className="list-dics list-inside text-gray-700">
                                            {edu.educationdescription?.split("\n").map((line, idx) =>(
                                                <li key={idx}>{line}</li>
                                            )) || <li>Education Description</li>}
                                        </ul>
                                    </div>
                                ))}    
                            </section>
                            
                        )}
                            
                        
                        {formData.workexperience.length > 0 && (
                            <section>
                                <h3 className="font-semibold text-blue-600 uppercase tracking-wide text-sm">Work Experience</h3>
                                {formData.workexperience.map((exp, index) =>(
                                    <div key={exp.id} className="mb-3">
                                        <div className="flex flex-row justify-between">
                                            <a 
                                                href={exp.link || "#"}
                                                target="_blank"
                                                rel="noopener noreferrer" 
                                                className="italic text-blue-600 underline"
                                            >
                                                {exp.company || "Company Name"}
                                            </a>
                                            
                                            <p className="text-gray-600">
                                                {exp.duration || "Duration"}
                                            </p>
                                        </div>
                                        <p className="font-semibold">{exp.jobtitle || "Job Title"}</p>
                                        
                                        
                                        <ul className="list-dics list-inside text-gray-700">
                                            {exp.description?.split("\n").map((line, idx) =>(
                                                <li key={idx}>{line}</li>
                                            )) || <li>Education Description</li>}
                                        </ul>
                                        
                                    </div>
                                ))}    
                            </section>
                            
                        )}
                        
                        {formData.projects.length > 0 && (
                            <section>
                                <h3 className="font-semibold text-blue-600 uppercase tracking-wide text-sm">Projects</h3>
                                {formData.projects.map((prj) =>(
                                    <div key={prj.id} className="mb-3">
                                        <div className="flex flex-row justify-between">
                                            <p className="font-semibold">{prj.title || "Project Name"}</p>
                                                <a 
                                                    
                                                    target="_blank"
                                                    rel="noopener noreferrer" 
                                                    className="italic text-blue-600 underline"
                                                >
                                                    {prj.link || "webiste"}
                                                </a>

                                                <a 
                                                    
                                                    target="_blank"
                                                    rel="noopener noreferrer" 
                                                    className="italic text-blue-600 underline"
                                                >
                                                    {prj.source_code || "source_code"}
                                                </a>
                                                
                                            
                                                
                                            
                                            <p className="text-gray-600">{prj.skill || "Skill"}</p>
                                        </div>  
                                        
                                        <ul className="list-dics list-inside text-gray-700">
                                            <li>{prj.description || "Project Description"}</li>
                                        </ul>
                                    </div>
                                ))}    
                            </section>
                            
                        )}
                        
                        <section>
                            <h3 className="font-semibold text-blue-600 uppercase tracking-wide text-sm">Skills</h3>
                            <p className="text-gray-700 whitespace-pre-wrap">
                                {formData.skills || "Add Your skills"}
                            </p>
                        </section>
                        
                        
                    </article>
                </CardContent>
            </Card> 
        </div>
    </section>
    )
}