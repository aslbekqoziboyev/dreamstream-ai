import React, { useState } from 'react';
import { Download, Trash2, Maximize2, Calendar, Loader2, LucideIcon } from 'lucide-react';
import { GeneratedImage } from '../types';

interface ImageCardProps {
  image: GeneratedImage;
  onDelete: (id: string) => void;
  onZoom: (image: GeneratedImage) => void;
}

interface ActionButtonProps {
  onClick: (e: React.MouseEvent) => void;
  icon: LucideIcon;
  label: string;
  className: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ onClick, icon: Icon, label, className }) => (
  <div className="relative group/tooltip">
    <button
      onClick={onClick}
      className={className}
      aria-label={label}
    >
      <Icon className="w-4 h-4" />
    </button>
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-2.5 py-1 bg-slate-950/90 backdrop-blur-md border border-white/10 text-[11px] font-medium text-slate-200 rounded-md opacity-0 group-hover/tooltip:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-xl transform translate-y-1 group-hover/tooltip:translate-y-0 z-20">
      {label}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-950/90 border-r border-b border-white/10 rotate-45"></div>
    </div>
  </div>
);

const ImageCard: React.FC<ImageCardProps> = ({ image, onDelete, onZoom }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `dreamstream-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(image.id);
  };

  const formatDate = (timestamp: number) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(timestamp));
  };

  return (
    <div 
      className="break-inside-avoid relative group rounded-2xl overflow-hidden glass-panel transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:-translate-y-1 bg-slate-900/40 cursor-pointer"
      onClick={() => isLoaded && onZoom(image)}
    >
      {/* Image Container */}
      <div className="relative min-h-[200px]">
        {/* Loading Spinner */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-900/50 backdrop-blur-sm">
            <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
          </div>
        )}
        
        <img 
          src={image.url} 
          alt={image.prompt} 
          className={`w-full h-auto object-cover transition-opacity duration-700 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
        />
        
        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 ${!isLoaded ? 'hidden' : ''}`}>
          <p className="text-white text-sm font-medium line-clamp-2 mb-4 drop-shadow-md">
            "{image.prompt}"
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <ActionButton 
                onClick={(e) => {
                   e.stopPropagation();
                   onZoom(image);
                }}
                icon={Maximize2}
                label="Zoom Image"
                className="p-2 bg-purple-500/20 backdrop-blur-md rounded-lg hover:bg-purple-500/40 text-purple-200 transition-colors"
              />
              <ActionButton 
                onClick={handleDownload}
                icon={Download}
                label="Download"
                className="p-2 bg-white/20 backdrop-blur-md rounded-lg hover:bg-white/30 text-white transition-colors"
              />
              <ActionButton 
                onClick={handleDelete}
                icon={Trash2}
                label="Delete"
                className="p-2 bg-red-500/20 backdrop-blur-md rounded-lg hover:bg-red-500/40 text-red-200 transition-colors"
              />
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-1 bg-black/40 px-2 py-1 rounded-md backdrop-blur-sm">
               <Calendar className="w-3 h-3" />
               {formatDate(image.timestamp)}
            </div>
          </div>
        </div>
      </div>

      {/* Info visible when not hovering (Mobile friendly) */}
      <div className={`p-4 md:hidden border-t border-white/5 bg-slate-900/50 ${!isLoaded ? 'hidden' : ''}`}>
          <div className="flex justify-between items-center mb-2">
             <span className="text-xs font-semibold text-purple-300 px-2 py-0.5 rounded-full bg-purple-900/30 border border-purple-500/20">
              {image.style}
             </span>
             <span className="text-xs text-slate-500">{formatDate(image.timestamp)}</span>
          </div>
          <p className="text-sm text-slate-300 line-clamp-2 mb-3">"{image.prompt}"</p>
          <div className="flex gap-2">
            <button 
                onClick={handleDownload}
                className="flex-1 py-2 bg-slate-800 rounded-lg text-xs font-medium text-white flex items-center justify-center gap-2"
            >
              <Download className="w-3 h-3" /> Save
            </button>
            <button 
                onClick={handleDelete}
                className="px-3 py-2 bg-slate-800 rounded-lg text-xs font-medium text-red-400"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
      </div>
    </div>
  );
};

export default ImageCard;