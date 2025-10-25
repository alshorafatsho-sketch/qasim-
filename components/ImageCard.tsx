import React from 'react';
import { GeneratedImage } from '../types';
import { TrashIcon, EditIcon, PrintIcon, DownloadIcon } from './Icons';

interface ImageCardProps {
  image: GeneratedImage;
  onDelete: (id: number) => void;
  onEdit: (image: GeneratedImage) => void;
  onPrint: (image: GeneratedImage) => void;
  onDownload: (image: GeneratedImage) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onDelete, onEdit, onPrint, onDownload }) => {
  const buttonStyle = "p-2 bg-slate-700/80 hover:bg-slate-600 rounded-full text-white transition-all duration-200";

  return (
    <div className="group relative aspect-w-1 aspect-h-1 bg-slate-800 rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <img
        src={image.src}
        alt={image.prompt}
        className="object-contain w-full h-full bg-white"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
        <p className="text-white text-center text-xs opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">{image.prompt}</p>
      </div>
      
      <div className="absolute top-2 right-2 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button onClick={() => onEdit(image)} className={buttonStyle} aria-label="Edit prompt">
          <EditIcon className="w-5 h-5" />
        </button>
        <button onClick={() => onPrint(image)} className={buttonStyle} aria-label="Print image">
          <PrintIcon className="w-5 h-5" />
        </button>
        <button onClick={() => onDownload(image)} className={buttonStyle} aria-label="Download image">
          <DownloadIcon className="w-5 h-5" />
        </button>
        <button
          onClick={() => onDelete(image.id)}
          className="p-2 bg-red-600/80 hover:bg-red-500 rounded-full text-white transition-all duration-200"
          aria-label="Delete image"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ImageCard;