
import React from 'react';
import { CATEGORIES, PAPER_SIZES, MAX_PAGES } from '../constants';
import { PaperSizeValue } from '../types';
import Spinner from './Spinner';
import { WandIcon } from './Icons';

interface ControlsProps {
  paperSize: PaperSizeValue;
  setPaperSize: (size: PaperSizeValue) => void;
  category: string;
  setCategory: (category: string) => void;
  numPages: number;
  setNumPages: (num: number) => void;
  customPrompt: string;
  setCustomPrompt: (prompt: string) => void;
  isLoading: boolean;
  onGenerate: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  paperSize,
  setPaperSize,
  category,
  setCategory,
  numPages,
  setNumPages,
  customPrompt,
  setCustomPrompt,
  isLoading,
  onGenerate,
}) => {
  const handleNumPagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, Math.min(MAX_PAGES, Number(e.target.value)));
    setNumPages(value);
  };
  
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700 w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Category */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="category" className="text-sm font-medium text-slate-300">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={isLoading}
            className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        
        {/* Paper Size */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="paper-size" className="text-sm font-medium text-slate-300">Paper Size</label>
          <select
            id="paper-size"
            value={paperSize}
            onChange={(e) => setPaperSize(e.target.value as PaperSizeValue)}
            disabled={isLoading}
            className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200"
          >
            {PAPER_SIZES.map((size) => (
              <option key={size.name} value={size.value}>{size.name}</option>
            ))}
          </select>
        </div>

        {/* Number of Pages */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="num-pages" className="text-sm font-medium text-slate-300">Number of Pages</label>
          <input
            id="num-pages"
            type="number"
            value={numPages}
            onChange={handleNumPagesChange}
            min="1"
            max={MAX_PAGES}
            disabled={isLoading}
            className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200"
          />
        </div>

        {/* Special Description */}
        <div className="flex flex-col space-y-2 md:col-span-2 lg:col-span-4">
            <label htmlFor="custom-prompt" className="text-sm font-medium text-slate-300">
                Special Description (Chatbox)
            </label>
            <textarea
                id="custom-prompt"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g., 'a cat wearing a superhero cape', 'a robot playing guitar'..."
                rows={3}
                disabled={isLoading}
                className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200 resize-none"
            />
        </div>
      </div>
      
      {/* Generate Button */}
      <div className="mt-6">
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 transform hover:-translate-y-0.5"
        >
          {isLoading ? (
            <Spinner />
          ) : (
            <>
              <WandIcon className="w-5 h-5 mr-2" />
              Generate Coloring Pages
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Controls;
