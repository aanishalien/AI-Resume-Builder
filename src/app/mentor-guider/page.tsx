"use client"

import { Card,CardHeader,CardTitle,CardContent, CardDescription } from "@/components/ui/card"
import { ChatBubble } from "@/components/chat-bubble"
import { CourseCard } from "@/components/course-card"
import { Badge, BookOpen, Lightbulb,Send } from "lucide-react"
import { useMemo, useState,useRef } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Play } from "lucide-react"

type Message = {id: string; role: "user" |
    "assistant"; content: string;
}

const starterMessages: Message[] =[
    {
        id: "ml",
        role: "assistant",
        content: "Hi"
    }
]

const suggestions = [
    "What are the Perfect Projects on My resume as Software Engineer",
    "How to Land 100k Job on Software Engineering",
    "How to Become an AI Expert."
]

const learningSkills = ["React", "TypeScript", "System Design", "DSA", "Testing", "FastAPI"]

const courses = [
    { title: "React Fundamentals", platform: "egghead.io", link: "https://egghead.io" },
    { title: "TypeScript for Beginners", platform: "Udemy", link: "https://udemy.com" },
    { title: "System Design Basics", platform: "educative", link: "https://educative.io" },
    { title: "Testing React Apps", platform: "Kent C. Dodds", link: "https://testingjavascript.com" },
]

export default function MentorGuide(){
    
    const [messages, setMessages] = useState<Message[]>(starterMessages)
    const listRef = useRef<HTMLDivElement>(null)
    const [input, setInput] = useState<string>("")

    function addUserMessage(text:string){
        const msg: Message = {id: crypto.randomUUID(),
        role:"user", content:text}
        setMessages((prev) =>[...prev, msg])
        const reply: Message = {
            id: crypto.randomUUID(),
            role:"assistant",
            content:
                "Great question! Consider focusing on core fundamentals, building small projects, and practicing consistently. I can also suggest a learning plan on the right.",
            
        }
            setTimeout(()=>{
            setMessages((prev) =>[...prev, reply])
            listRef.current?.scrollTo({ top: listRef.
            current.scrollHeight, behavior:"smooth"})
        },400)
    }
    

    function onSend(){
        const text = input.trim()
        if(!text) return
        addUserMessage(text)
        setInput("")
    }

    const suggestionButton = useMemo(
    () => 
        suggestions.map((s, i) =>(
            <Button 
                key={`sg-${i}`}
                size="sm"
                variant="outline"
                className="border-gray-300 bg-transparent"
                onClick={() => addUserMessage(s)}
            >
                {s}
            </Button>
        )),
    [],
    )


    return(
    <section className="conatiner mx-auto px-4 py-4">
        <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold">AI Mentor Guide</h1>
            <p className="text-gray-600">Chat with an AI mentor and follow personalized learning plan.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
            <Card className="border-gray-200">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                        
                        Mentor Chat
                    </CardTitle>
                    <CardDescription>Ask Career questions and get Guidance.</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                    <div className="flex flex-wrap-gap-2 mb-3">{suggestionButton}</div>
                    <Separator className="mb-3"/>
                    <ScrollArea className="h-[50vh] rounded-md border border-gray-200" ref=
                    {listRef as any}>
                        <div className="p-4 space-y-3">
                            {messages.map((m) => (
                                <ChatBubble key={m.id} role={m.role} content={m.content}/>
                            ))}
                        </div>
                    </ScrollArea>
                    <div className="flex gap-2 mt-3">
                        <Input 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type Your message ..."
                            onKeyDown={(e) =>{
                                if (e.key === "Enter") onSend()
                            }}
                            aria-label="Message input"
                        />
                        <Button onClick={onSend}
                        className="bg-blue-600 hover:bg-blue-600/90" aria-label="Send message">
                            <Send className="h-4 w-4"/>

                        </Button>
                    </div>
                    
                </CardContent>
                
            </Card>
            <div className="space-y-4">
                <Card className="border-gray-200">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-blue-600"/> Learning Plan
                        </CardTitle>
                        <CardDescription>Recommend skills to focus on</CardDescription>
                    </CardHeader>
                    
                </Card>
                <Card className="border-gray-200">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Play className="h-5 w-5 text-blue-600"/>
                            Suggested Course
                        </CardTitle>
                        <CardDescription>Curated course suggestions</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-3">
                        {courses.map((c, idx) =>(
                            <CourseCard key={`c-${idx}`} title={c.title} platform={c.platform} link={c.link}/>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    </section>
    )
}