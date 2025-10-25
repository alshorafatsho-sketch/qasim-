import React from 'react';
import { GeneratedImage } from '../types';
import ImageCard from './ImageCard';

interface ImageGridProps {
  images: GeneratedImage[];
  onDelete: (id: number) => void;
  onEdit: (image: GeneratedImage) => void;
  onPrint: (image: GeneratedImage) => void;
  onDownload: (image: GeneratedImage) => void;
  isLoading: boolean;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onDelete, onEdit, onPrint, onDownload, isLoading }) => {
  if (images.length === 0 && !isLoading) {
    return (
      <div className="text-center py-20 px-6 bg-slate-800/50 border border-slate-700 rounded-2xl mt-8">
        <h3 className="text-2xl font-bold text-slate-300">Welcome to the Coloring Page Creator!</h3>
        <p className="mt-2 text-slate-400">
          Adjust the settings above and click "Generate" to create your first masterpiece.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {images.map((img) => (
        <ImageCard 
          key={img.id} 
          image={img} 
          onDelete={onDelete}
          onEdit={onEdit}
          onPrint={onPrint}
          onDownload={onDownload} 
        />
      ))}
    </div>
  );
};

export default ImageGrid;