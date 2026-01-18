import React, { useState } from 'react';
import { GeneratedImage } from '../types';
import ImageCard from './ImageCard';
import { ImageIcon, X } from 'lucide-react';

interface GalleryProps {
  images: GeneratedImage[];
  onDelete: (id: string) => void;
}

const Gallery: React.FC<GalleryProps> = ({ images, onDelete }) => {
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  return (
    <section id="gallery" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-purple-500/20 p-2 rounded-lg">
          <ImageIcon className="w-6 h-6 text-purple-400" />
        </div>
        <h2 className="text-3xl font-bold text-white">Your Creations</h2>
        <span className="bg-slate-800 text-slate-400 text-xs px-2 py-1 rounded-full">{images.length}</span>
      </div>

      {images.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-3xl border-dashed border-2 border-slate-700">
          <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ImageIcon className="w-10 h-10 text-slate-600" />
          </div>
          <h3 className="text-xl font-medium text-slate-300 mb-2">No Images Yet</h3>
          <p className="text-slate-500 max-w-md mx-auto">
            Use the generator above to create your first masterpiece. Your generation history will appear here.
          </p>
        </div>
      ) : (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((image) => (
            <ImageCard 
              key={image.id} 
              image={image} 
              onDelete={onDelete} 
              onZoom={setSelectedImage}
            />
          ))}
        </div>
      )}

      {/* Full Screen Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8" role="dialog" aria-modal="true">
           {/* Backdrop */}
           <div 
             className="absolute inset-0 bg-black/95 backdrop-blur-lg animate-[fadeIn_0.2s_ease-out]"
             onClick={() => setSelectedImage(null)}
           ></div>

           {/* Content */}
           <div className="relative z-10 w-full h-full flex flex-col items-center justify-center pointer-events-none">
              <div className="relative pointer-events-auto max-w-full max-h-full flex flex-col items-center">
                 <button
                    className="absolute top-4 right-4 md:-right-16 md:-top-4 p-2 text-white/50 hover:text-white bg-black/20 hover:bg-black/40 rounded-full transition-colors z-20"
                    onClick={() => setSelectedImage(null)}
                  >
                    <X className="w-8 h-8" />
                  </button>

                  <img 
                     src={selectedImage.url} 
                     alt={selectedImage.prompt} 
                     className="max-h-[85vh] w-auto object-contain rounded-lg shadow-2xl animate-[zoomIn_0.3s_ease-out]"
                  />

                  <div className="mt-4 text-center max-w-3xl glass-panel p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 animate-[fadeIn_0.4s_ease-out_0.1s] opacity-0 [animation-fill-mode:forwards]">
                     <p className="text-white font-medium text-lg leading-relaxed">"{selectedImage.prompt}"</p>
                     <div className="flex items-center justify-center gap-3 mt-2 text-xs text-slate-400 uppercase tracking-wider">
                        <span className="px-2 py-0.5 rounded border border-white/10 bg-white/5">{selectedImage.style}</span>
                        <span>•</span>
                        <span>{new Date(selectedImage.timestamp).toLocaleString()}</span>
                     </div>
                  </div>
              </div>
           </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;