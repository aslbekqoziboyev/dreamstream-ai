import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Generator from './components/Generator';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import { GeneratedImage, ArtStyle } from './types';

const App: React.FC = () => {
  const [images, setImages] = useState<GeneratedImage[]>([]);

  // Smooth scroll handler
  const scrollToGenerator = () => {
    const generatorSection = document.getElementById('generator');
    if (generatorSection) {
      generatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleImageGenerated = (url: string, prompt: string, style: ArtStyle) => {
    const newImage: GeneratedImage = {
      id: Math.random().toString(36).substring(2, 9),
      url,
      prompt,
      style,
      timestamp: Date.now()
    };
    // Add new image to the beginning of the list
    setImages(prev => [newImage, ...prev]);
  };

  const handleDeleteImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans text-white relative selection:bg-pink-500/30">
       {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          <Hero onStartCreating={scrollToGenerator} />
          
          <div className="relative">
             {/* Divider glow */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
             
             <Generator onImageGenerated={handleImageGenerated} />
          </div>

          <Gallery images={images} onDelete={handleDeleteImage} />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;