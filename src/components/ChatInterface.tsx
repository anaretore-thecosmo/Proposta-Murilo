import { useState, useRef, useEffect } from "react";
import { Send, User, Bot, Search, MapPin, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { ai, models, Message } from "@/lib/gemini";
import { toast } from "sonner";

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", content: "Hello! I'm Lumina, your creative AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [useSearch, setUseSearch] = useState(false);
  const [useMaps, setUseMaps] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const tools = [];
      if (useSearch) tools.push({ googleSearch: {} });
      if (useMaps) tools.push({ googleMaps: {} });

      const response = await ai.models.generateContent({
        model: models.chat,
        contents: [...messages, userMessage].map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        config: {
          tools: tools.length > 0 ? tools : undefined,
          toolConfig: tools.length > 0 ? { includeServerSideToolInvocations: true } : undefined,
          systemInstruction: "You are Lumina, a creative and helpful AI assistant. You have access to real-time search and maps data when the user enables them. Provide clear, concise, and inspiring answers."
        }
      });

      setMessages(prev => [...prev, { role: "model", content: response.text || "I'm sorry, I couldn't generate a response." }]);
    } catch (error) {
      console.error("Chat error:", error);
      toast.error("Failed to get response from Gemini");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Badge variant={useSearch ? "default" : "outline"} 
            className={`cursor-pointer transition-all ${useSearch ? "bg-indigo-600 hover:bg-indigo-700" : "hover:bg-zinc-800"}`}
            onClick={() => {
              setUseSearch(!useSearch);
              if (!useSearch) setUseMaps(false);
            }}
          >
            <Search className="w-3 h-3 mr-1" />
            Search Grounding
          </Badge>
          <Badge variant={useMaps ? "default" : "outline"} 
            className={`cursor-pointer transition-all ${useMaps ? "bg-emerald-600 hover:bg-emerald-700" : "hover:bg-zinc-800"}`}
            onClick={() => {
              setUseMaps(!useMaps);
              if (!useMaps) setUseSearch(false);
            }}
          >
            <MapPin className="w-3 h-3 mr-1" />
            Maps Grounding
          </Badge>
        </div>
        <div className="text-xs text-zinc-500 font-mono">
          {messages.length} messages in history
        </div>
      </div>

      <ScrollArea className="flex-1 pr-4 mb-4" ref={scrollRef}>
        <div className="space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === "user" ? "bg-zinc-800" : "bg-indigo-600/20 text-indigo-400"
              }`}>
                {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user" 
                  ? "bg-indigo-600 text-white" 
                  : "bg-zinc-900 border border-zinc-800 text-zinc-200"
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                <span className="text-xs text-zinc-500 italic">Lumina is thinking...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-500"></div>
        <div className="relative flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-2 shadow-2xl">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask Lumina anything..."
            className="flex-1 bg-transparent border-none focus-visible:ring-0 text-zinc-100"
          />
          <Button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-4"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
