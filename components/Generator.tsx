import React, { useState } from 'react';
import { Wand2, Loader2, Sparkles, Image as ImageIcon } from 'lucide-react';
import { ArtStyle } from '../types';
import { generateImage } from '../services/geminiService';

interface GeneratorProps {
  onImageGenerated: (url: string, prompt: string, style: ArtStyle) => void;
}

const Generator: React.FC<GeneratorProps> = ({ onImageGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle>(ArtStyle.NONE);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      const imageUrl = await generateImage(prompt, selectedStyle);
      onImageGenerated(imageUrl, prompt, selectedStyle);
      setPrompt(''); // Optional: clear prompt on success? Maybe keep it for tweaks. Let's keep it.
    } catch (err) {
      setError("Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <section id="generator" className="py-12 px-6 max-w-5xl mx-auto">
      <div className="glass-panel rounded-3xl p-1 shadow-2xl shadow-purple-900/10 border border-white/10 relative overflow-hidden">
        {/* Glow effect inside card */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"></div>
        
        <div className="bg-[#0b1121]/80 backdrop-blur-xl rounded-[20px] p-6 md:p-10">
          <div className="flex items-center gap-3 mb-6 text-purple-300">
             <Wand2 className="w-5 h-5" />
             <h3 className="text-sm font-semibold tracking-wider uppercase">AI Image Generator</h3>
          </div>

          <div className="space-y-6">
            <div className="relative group">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe the image you want to generate... (e.g., A futuristic cyberpunk city with neon lights in rain)"
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 md:p-6 text-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none min-h-[120px] shadow-inner"
              />
              <div className="absolute bottom-3 right-3 text-xs text-slate-500">
                {prompt.length} chars
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
              <div className="space-y-3 w-full md:w-auto">
                <label className="text-sm text-slate-400 font-medium">Choose Style</label>
                <div className="flex flex-wrap gap-2">
                  {Object.values(ArtStyle).map((style) => (
                    <button
                      key={style}
                      onClick={() => setSelectedStyle(style)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                        selectedStyle === style
                          ? 'bg-purple-600/20 border-purple-500 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className={`
                  w-full md:w-auto px-8 py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all duration-300
                  ${isGenerating || !prompt.trim() 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:scale-[1.02] active:scale-[0.98] neon-glow'}
                `}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Art
                  </>
                )}
              </button>
            </div>
            
            {error && (
              <div className="text-red-400 bg-red-900/20 border border-red-900/50 p-3 rounded-lg text-sm text-center">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Generator;