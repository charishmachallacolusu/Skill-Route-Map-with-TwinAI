import React, { useState, useEffect, useRef } from "react";
import { Message, UserProfile } from "../types";
import { Send, Bot, User, Sparkles, AlertCircle, BookOpen, RotateCcw } from "lucide-react";

interface AIInstructorProps {
  activeTopic: string;
  activeTopicDescription?: string;
  userProfile: UserProfile;
  isDarkMode: boolean;
  onTutorQuery?: () => void;
}

export default function AIInstructor({ 
  activeTopic, 
  activeTopicDescription, 
  userProfile, 
  isDarkMode,
  onTutorQuery 
}: AIInstructorProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Restart chat / Reset context when user switches nodes
  useEffect(() => {
    // Generate initial welcome message from the tutor tailored to the specific active topic
    const initialMsg: Message = {
      id: "initial-message",
      sender: "tutor",
      text: `Hello ${userProfile.fullName}! 👋 I'm your dedicated AI Tutor. 

I see you're currently studying the topic **"${activeTopic}"** (${userProfile.skillLevel} level). 

Feel free to ask me anything about this—from simple analogies, explaining tricky code lines, to career directions! Would you like a quick overview or have a specific question?`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    setMessages([initialMsg]);
    setInput("");
    setErrorStatus(null);
  }, [activeTopic, userProfile.fullName, userProfile.skillLevel]);

  // Scroll to bottom when messages list alters
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    setErrorStatus(null);
    onTutorQuery?.();

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: activeTopic,
          query: userMsg.text,
          history: messages.slice(-8), // Send last 8 turns for contextual memory
          currentSkillLevel: userProfile.skillLevel
        })
      });

      if (!response.ok) {
        throw new Error("Tutor backend connection interrupted.");
      }

      const data = await response.json();
      const tutorMsg: Message = {
        id: `tut-${Date.now()}`,
        sender: "tutor",
        text: data.text || "I was unable to structure an explanation at this moment. Let's try again in a bit!",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, tutorMsg]);
    } catch (err: any) {
      console.error("Fetch Tutor Error:", err);
      setErrorStatus("Could not fetch remote AI response. Running in offline tutor mode!");
      
      // Setup a useful default answer as offline fallback
      const offlineMsg: Message = {
        id: `tut-${Date.now()}`,
        sender: "tutor",
        text: `### 📚 Study Insights: ${activeTopic}\n\nI encountered an offline state with the remote brain center, but here is a handy educational breakdown of **${activeTopic}**:\n\n* **Primary Goal**: Fully master this node by typing out elements manually.\n* **Analogy**: Think of this concept like constructing brick walls; each line provides the mortar preserving structural stability.\n* **Quiz Check**: Ask yourself how you'd build a smaller version of this to practice!`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, offlineMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    const initialMsg: Message = {
      id: "initial-reset",
      sender: "tutor",
      text: `Chat history cleared! Welcome back to studying **"${activeTopic}"**. What shall we break down next?`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    setMessages([initialMsg]);
  };

  return (
    <div 
      id="ai-tutor-container"
      className={`flex flex-col h-full rounded-2xl border transition-all ${
        isDarkMode 
          ? "bg-neutral-900 border-neutral-800 text-neutral-100" 
          : "bg-white border-slate-100 text-slate-800"
      }`}
    >
      {/* Header bar */}
      <div className={`p-4 border-b flex items-center justify-between ${
        isDarkMode ? "border-neutral-800 bg-neutral-900/60" : "border-slate-100 bg-slate-50/50"
      }`}>
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-blue-500/15 text-blue-500">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-bold uppercase tracking-wider font-display">AI Campus Tutor</span>
              <span className="text-[10px] bg-green-500/10 text-green-500 px-1.5 py-0.5 rounded-full font-bold">Online</span>
            </div>
            <p className={`text-[10px] truncate max-w-[180px] font-medium ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
              Topic: {activeTopic}
            </p>
          </div>
        </div>
        <button 
          onClick={resetChat}
          title="Restart Chat"
          className={`p-2 rounded-xl border transition-all ${
            isDarkMode 
              ? "border-neutral-850 hover:bg-neutral-850 text-neutral-400" 
              : "border-slate-200/60 hover:bg-slate-50 text-slate-600"
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Messages Sandbox */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[480px]">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex items-start space-x-2.5 ${msg.sender === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"}`}
          >
            {/* User / Tutor Mini Avatar */}
            <div className={`p-1.5 rounded-lg shrink-0 ${
              msg.sender === "user" 
                ? "bg-blue-650 text-white" 
                : "bg-emerald-500/10 text-emerald-500"
            }`}>
              {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            {/* Bubble */}
            <div className={`max-w-[85%] rounded-2xl p-4 text-xs font-medium space-y-2 leading-relaxed ${
              msg.sender === "user" 
                ? "bg-blue-650 text-white" 
                : isDarkMode 
                  ? "bg-neutral-850 text-neutral-200 border border-neutral-800" 
                  : "bg-slate-50 text-slate-700 border border-slate-100"
            }`}>
              {/* Tutor responses can have complex markdown elements */}
              {msg.sender === "tutor" ? (
                <div className="prose prose-sm max-w-none break-words text-[11px] prose-slate dark:prose-invert">
                  {msg.text.split("\n").map((line, idx) => {
                    if (line.startsWith("###")) {
                      return <h4 key={idx} className="font-bold text-xs uppercase tracking-wider text-blue-500 mt-2 mb-1">{line.replace("###", "").trim()}</h4>;
                    } else if (line.startsWith("##")) {
                      return <h3 key={idx} className="font-bold text-xs tracking-wider text-emerald-500 mt-2 mb-1">{line.replace("##", "").trim()}</h3>;
                    } else if (line.startsWith("#")) {
                      return <h2 key={idx} className="font-bold text-sm tracking-wide text-blue-500 mt-2 mb-1">{line.replace("#", "").trim()}</h2>;
                    } else if (line.startsWith("- [x]")) {
                      return <div key={idx} className="flex items-center space-x-1.5 my-1 text-emerald-400 font-bold bg-emerald-500/5 p-1 rounded">✔️ {line.replace("- [x]", "").trim()}</div>;
                    } else if (line.startsWith("- [ ]")) {
                      return <div key={idx} className="flex items-center space-x-1.5 my-1 text-slate-400">❌ {line.replace("- [ ]", "").trim()}</div>;
                    } else if (line.startsWith("-") || line.startsWith("*")) {
                      return <li key={idx} className="ml-2 list-disc">{line.substring(2).trim()}</li>;
                    } else if (line.trim().startsWith("1.") || line.trim().startsWith("2.") || line.trim().startsWith("3.")) {
                      return <li key={idx} className="ml-2 list-decimal">{line.trim()}</li>;
                    }
                    return <p key={idx} className="my-1">{line}</p>;
                  })}
                </div>
              ) : (
                <div className="whitespace-pre-wrap">{msg.text}</div>
              )}
              <div className={`text-[9px] text-right ${msg.sender === "user" ? "text-blue-200" : "text-slate-500"}`}>
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 rounded-lg shrink-0 bg-emerald-500/10 text-emerald-500 animate-spin">
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            </div>
            <div className={`p-4 rounded-2xl text-[11px] font-medium border animate-pulse ${
              isDarkMode ? "bg-neutral-850 text-neutral-400 border-neutral-800" : "bg-slate-50 text-slate-500 border-slate-100"
            }`}>
              AI Tutor is analyzing your query from the textbook model... please wait a brief moment.
            </div>
          </div>
        )}

        {errorStatus && (
          <div className="flex items-center space-x-1 text-rose-500 bg-rose-500/5 p-2 rounded-xl text-[10px] font-medium">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errorStatus}</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input controls form */}
      <form onSubmit={handleSendMessage} className="p-3 border-t border-neutral-800">
        <div className="relative">
          <input
            id="tutor-chat-input"
            type="text"
            placeholder="Ask me anything: 'Explain Flexbox with a cooking analogy'..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            className={`w-full rounded-xl py-3 pl-4 pr-12 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500 border text-ellipsis ${
              isDarkMode 
                ? "bg-neutral-850 border-neutral-800 placeholder-neutral-500 text-white disabled:opacity-40" 
                : "bg-slate-50 border-slate-200 placeholder-slate-400 text-slate-800 disabled:opacity-40"
            }`}
          />
          <button
            id="tutor-send-btn"
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`absolute right-1.5 top-1.5 p-2 rounded-lg transition-all ${
              input.trim() && !isLoading
                ? "bg-blue-650 hover:bg-blue-700 text-white"
                : "bg-slate-300/15 text-slate-400"
            }`}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
