import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, Sparkles, Loader2, Maximize2 } from 'lucide-react';

export default function RenderTab() {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleGenerate = () => {
    if (!image || !prompt) return;
    setIsGenerating(true);
    // Simulate SD + ControlNet processing (MLSD)
    setTimeout(() => {
      setOutput(image); // In a real app, this would be the AI output
      setIsGenerating(false);
    }, 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold uppercase tracking-tight">Source Geometry</h3>
          <div 
            onClick={() => fileRef.current?.click()}
            className="aspect-[4/3] border-2 border-dashed border-draft/30 relative flex flex-col items-center justify-center gap-4 cursor-pointer overflow-hidden group"
          >
            {image ? (
              <img src={image} className="w-full h-full object-cover" />
            ) : (
              <>
                <ImageIcon className="w-12 h-12 opacity-20" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-40">Upload SketchUp/Rhino Model Export</span>
              </>
            )}
            <input 
              type="file" 
              ref={fileRef} 
              className="hidden" 
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setImage(URL.createObjectURL(file));
              }} 
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold uppercase tracking-tight">Control Parameter</h3>
          <div className="border border-draft p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-widest opacity-50">Style Prompt</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="BRUTALIST CONCRETE, SUNSET LIGHTING, PHOTOREALISTIC, HIGH-RESOLUTION..."
                className="w-full bg-transparent border border-draft/20 focus:border-draft p-4 outline-none resize-none h-24 uppercase text-sm font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 border border-draft text-center text-xs font-bold uppercase opacity-100 bg-draft text-blueprint">
                ControlNet: MLSD
              </div>
              <div className="p-3 border border-draft/20 text-center text-xs font-bold uppercase opacity-50">
                Model: SDXL-Turbo
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !image || !prompt}
              className="w-full py-4 bg-draft text-blueprint font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 disabled:opacity-30 hover:scale-[1.01] transition-transform"
            >
              {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles className="w-5 h-5" />}
              {isGenerating ? 'Synthesizing...' : 'Generate Render'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-bold uppercase tracking-tight">Processed Visualization</h3>
        <div className="aspect-[4/3] border border-draft relative group overflow-hidden bg-white/5">
          {output ? (
            <div className="w-full h-full relative">
              <img src={output} className="w-full h-full object-cover filter brightness-110 contrast-110" />
              <div className="absolute inset-0 bg-blueprint/40 pointer-events-none" />
              <div className="absolute bottom-6 right-6 p-3 bg-draft text-blueprint">
                <Maximize2 className="w-5 h-5" />
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center opacity-10">
              <Sparkles className="w-24 h-24" />
            </div>
          )}
          {isGenerating && (
            <div className="absolute inset-0 bg-blueprint/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
              <div className="w-64 h-1 bg-draft/20 relative">
                <motion.div 
                  className="absolute inset-y-0 left-0 bg-draft"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 4 }}
                />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] animate-pulse">Running Diffusion Pass</span>
            </div>
          )}
        </div>
        <p className="text-xs opacity-40 uppercase tracking-widest leading-loose">
          Geometry Preserved Status: <span className="text-draft font-bold">LOCKED</span> <br />
          Line detection algorithm ensures structural integrity of architectural curves and edges.
        </p>
      </div>
    </div>
  );
}
