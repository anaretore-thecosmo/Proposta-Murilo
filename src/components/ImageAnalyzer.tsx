import React, { useState, useRef } from "react";
import { Upload, Search, Loader2, BrainCircuit, FileImage, X, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { analyzeImage } from "@/lib/gemini";
import { toast } from "sonner";

export default function ImageAnalyzer() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState("");
  const [prompt, setPrompt] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload an image file");
        return;
      }
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage || isAnalyzing) return;

    setIsAnalyzing(true);
    try {
      const base64Data = selectedImage.split(",")[1];
      const result = await analyzeImage(prompt || "Describe this image in detail.", base64Data, mimeType);
      setAnalysis(result);
    } catch (error) {
      console.error("Analysis error:", error);
      toast.error("Failed to analyze image");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-6xl mx-auto p-8 overflow-y-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
        {/* Upload & Prompt */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Upload Image</h3>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative group cursor-pointer border-2 border-dashed rounded-2xl transition-all duration-300 flex flex-col items-center justify-center p-8 min-h-[240px] ${
                selectedImage ? "border-indigo-500/50 bg-indigo-500/5" : "border-zinc-800 hover:border-zinc-700 bg-zinc-900/50"
              }`}
            >
              {selectedImage ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img src={selectedImage} alt="Selected" className="max-h-48 rounded-lg shadow-lg" referrerPolicy="no-referrer" />
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage(null);
                      setAnalysis(null);
                    }}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ) : (
                <>
                  <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6 text-zinc-400" />
                  </div>
                  <p className="text-sm text-zinc-400 font-medium">Click to upload or drag and drop</p>
                  <p className="text-xs text-zinc-600 mt-1">PNG, JPG, WEBP up to 10MB</p>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Question / Instructions</h3>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What's in this image? Can you identify the objects or text? (Optional)"
                className="w-full h-24 bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition"
              />
            </div>
          </div>

          <Button 
            onClick={handleAnalyze}
            disabled={isAnalyzing || !selectedImage}
            className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Analyze with Vision AI
              </>
            )}
          </Button>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Analysis Result</h3>
          <Card className="flex-1 bg-zinc-900 border-zinc-800 overflow-hidden flex flex-col">
            {isAnalyzing ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 p-12 text-center">
                <div className="w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-zinc-200">Vision AI is processing</p>
                  <p className="text-xs text-zinc-500">Scanning pixels and identifying patterns...</p>
                </div>
              </div>
            ) : analysis ? (
              <ScrollArea className="flex-1 p-6">
                <div className="prose prose-invert prose-sm max-w-none">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center shrink-0">
                      <BrainCircuit className="w-5 h-5" />
                    </div>
                    <div className="space-y-4 text-zinc-200 leading-relaxed">
                      {analysis.split('\n').map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 text-zinc-600 p-12 text-center">
                <BrainCircuit className="w-16 h-16 opacity-10" />
                <p className="text-sm italic max-w-[200px]">Upload an image and click analyze to see the AI's interpretation</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
