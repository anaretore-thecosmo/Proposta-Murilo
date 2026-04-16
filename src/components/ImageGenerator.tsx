import { useState } from "react";
import { ImageIcon, Download, Loader2, Sparkles, Wand2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { generateImage } from "@/lib/gemini";
import { toast } from "sonner";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [imageSize, setImageSize] = useState("1K");

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setGeneratedImage(null);
    try {
      const url = await generateImage(prompt, { aspectRatio, imageSize });
      setGeneratedImage(url);
      toast.success("Image generated successfully!");
    } catch (error) {
      console.error("Generation error:", error);
      toast.error("Failed to generate image");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement("a");
    link.href = generatedImage;
    link.download = `lumina-gen-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="flex flex-col h-full max-w-6xl mx-auto p-8 overflow-y-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Prompt</h3>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-10 group-focus-within:opacity-30 transition"></div>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A futuristic city with neon lights and flying cars, cinematic lighting, 8k..."
                className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition relative"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Aspect Ratio</h3>
              <Select value={aspectRatio} onValueChange={setAspectRatio}>
                <SelectTrigger className="bg-zinc-900 border-zinc-800 rounded-xl">
                  <SelectValue placeholder="Select ratio" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
                  <SelectItem value="1:1">1:1 Square</SelectItem>
                  <SelectItem value="16:9">16:9 Cinema</SelectItem>
                  <SelectItem value="9:16">9:16 Mobile</SelectItem>
                  <SelectItem value="3:2">3:2 Classic</SelectItem>
                  <SelectItem value="4:3">4:3 Standard</SelectItem>
                  <SelectItem value="21:9">21:9 Ultrawide</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Resolution</h3>
              <Select value={imageSize} onValueChange={setImageSize}>
                <SelectTrigger className="bg-zinc-900 border-zinc-800 rounded-xl">
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
                  <SelectItem value="1K">1K (Standard)</SelectItem>
                  <SelectItem value="2K">2K (High)</SelectItem>
                  <SelectItem value="4K">4K (Ultra)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5 mr-2" />
                Generate Image
              </>
            )}
          </Button>

          <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/50 space-y-3">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <Sparkles className="w-3 h-3 text-indigo-400" />
              <span>Powered by Gemini 3.1 Flash Image</span>
            </div>
            <p className="text-[10px] text-zinc-600 leading-relaxed">
              Higher resolutions (2K, 4K) may take longer to process. 
              Non-standard aspect ratios are optimized for artistic results.
            </p>
          </div>
        </div>

        {/* Preview */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Preview</h3>
            {generatedImage && (
              <Button variant="ghost" size="sm" onClick={downloadImage} className="text-zinc-400 hover:text-white">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            )}
          </div>
          
          <Card className="flex-1 bg-zinc-900 border-zinc-800 border-dashed border-2 flex items-center justify-center relative overflow-hidden min-h-[400px]">
            {isGenerating ? (
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-indigo-400 animate-pulse" />
                </div>
                <p className="text-sm text-zinc-500 animate-pulse">Crafting your masterpiece...</p>
              </div>
            ) : generatedImage ? (
              <div className="group relative w-full h-full flex items-center justify-center p-4">
                <img 
                  src={generatedImage} 
                  alt="Generated" 
                  className="max-w-full max-h-full rounded-lg shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <Button variant="secondary" size="sm" onClick={() => window.open(generatedImage, '_blank')}>
                    <Maximize2 className="w-4 h-4 mr-2" />
                    Full View
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 text-zinc-600">
                <ImageIcon className="w-16 h-16 opacity-10" />
                <p className="text-sm italic">Enter a prompt to start generating</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
