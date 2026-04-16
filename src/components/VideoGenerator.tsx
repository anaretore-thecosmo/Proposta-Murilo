import { useState } from "react";
import { Video, Download, Loader2, Sparkles, Wand2, Play, Film } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateVideo } from "@/lib/gemini";
import { toast } from "sonner";

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "9:16">("16:9");
  const [status, setStatus] = useState("");

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setGeneratedVideo(null);
    setStatus("Initializing Veo...");
    
    try {
      // In a real scenario, we'd have a more complex polling system
      // For now, we'll use the helper which handles the wait
      const videoUri = await generateVideo(prompt, { aspectRatio });
      setGeneratedVideo(videoUri);
      toast.success("Video generated successfully!");
    } catch (error) {
      console.error("Video generation error:", error);
      toast.error("Failed to generate video. Note: Veo generation can take several minutes.");
    } finally {
      setIsGenerating(false);
      setStatus("");
    }
  };

  return (
    <div className="flex flex-col h-full max-w-6xl mx-auto p-8 overflow-y-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Video Prompt</h3>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A majestic eagle soaring over snow-capped mountains at sunset, cinematic 4k..."
              className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition"
            />
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Aspect Ratio</h3>
            <Select value={aspectRatio} onValueChange={(v) => setAspectRatio(v as any)}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 rounded-xl">
                <SelectValue placeholder="Select ratio" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
                <SelectItem value="16:9">16:9 Landscape</SelectItem>
                <SelectItem value="9:16">9:16 Portrait</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl font-semibold shadow-lg shadow-purple-500/20 transition-all active:scale-[0.98]"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Film className="w-5 h-5 mr-2" />
                Generate Video
              </>
            )}
          </Button>

          <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/50 space-y-3">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>Powered by Veo 3.1 Fast</span>
            </div>
            <p className="text-[10px] text-zinc-600 leading-relaxed">
              Video generation is a complex process and can take 2-5 minutes. 
              Please do not refresh the page while the generation is in progress.
            </p>
          </div>
        </div>

        {/* Preview */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Video Preview</h3>
            {generatedVideo && (
              <Button variant="ghost" size="sm" asChild className="text-zinc-400 hover:text-white">
                <a href={generatedVideo} target="_blank" rel="noreferrer">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </a>
              </Button>
            )}
          </div>
          
          <Card className="flex-1 bg-zinc-900 border-zinc-800 border-dashed border-2 flex items-center justify-center relative overflow-hidden min-h-[400px]">
            {isGenerating ? (
              <div className="flex flex-col items-center gap-6 p-12 text-center">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full border-4 border-purple-500/10 border-t-purple-500 animate-spin"></div>
                  <Video className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-purple-400" />
                </div>
                <div className="space-y-2">
                  <p className="text-lg font-medium text-zinc-200">Veo is animating your vision</p>
                  <p className="text-sm text-zinc-500 max-w-xs mx-auto">
                    We're processing thousands of frames to create your cinematic video. This usually takes a few minutes.
                  </p>
                </div>
                <div className="flex flex-col gap-2 w-full max-w-xs">
                  <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 animate-[loading_10s_ease-in-out_infinite]"></div>
                  </div>
                  <p className="text-[10px] text-zinc-600 uppercase tracking-widest">{status}</p>
                </div>
              </div>
            ) : generatedVideo ? (
              <div className="w-full h-full flex items-center justify-center p-4">
                <video 
                  src={generatedVideo} 
                  controls 
                  autoPlay 
                  loop
                  className="max-w-full max-h-full rounded-lg shadow-2xl"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 text-zinc-600">
                <Film className="w-16 h-16 opacity-10" />
                <p className="text-sm italic">Describe a scene to generate a video</p>
              </div>
            )}
          </Card>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}
