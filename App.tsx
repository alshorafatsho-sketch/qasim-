import React, { useState, useCallback } from 'react';
import Controls from './components/Controls';
import ImageGrid from './components/ImageGrid';
import { generateColoringPage } from './services/geminiService';
import { GeneratedImage, PaperSizeValue } from './types';
import { CATEGORIES, PAPER_SIZES } from './constants';

const App: React.FC = () => {
  const [paperSize, setPaperSize] = useState<PaperSizeValue>(PAPER_SIZES[0].value);
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [numPages, setNumPages] = useState<number>(1);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      for (let i = 0; i < numPages; i++) {
        const fullPrompt = `${category}${customPrompt ? `, ${customPrompt}` : ''}`;
        const imageUrl = await generateColoringPage(category, customPrompt, paperSize);
        
        const newImage: GeneratedImage = {
          id: Date.now() + i,
          src: imageUrl,
          prompt: `Page ${i + 1}/${numPages}: ${fullPrompt}`,
        };

        // Update state with each new image for incremental loading
        setGeneratedImages(prevImages => [...prevImages, newImage]);
      }
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [numPages, category, customPrompt, paperSize]);

  const handleDelete = (id: number) => {
    setGeneratedImages((prevImages) => prevImages.filter((img) => img.id !== id));
  };
  
  const handleDownload = useCallback((image: GeneratedImage) => {
    const link = document.createElement('a');
    link.href = image.src;
    const filename = image.prompt
      .split(': ')[1]
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 50);
    link.download = `coloring-page-${filename || 'download'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const handlePrint = useCallback((image: GeneratedImage) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Print Coloring Page</title>
            <style>
              @media print {
                body { margin: 0; padding: 0; }
                img { max-width: 100%; max-height: 100vh; display: block; margin: auto; page-break-inside: avoid; }
                @page { size: auto; margin: 20mm; }
              }
            </style>
          </head>
          <body onload="window.print(); setTimeout(() => window.close(), 100);">
            <img src="${image.src}" alt="${image.prompt}" />
          </body>
        </html>
      `);
      printWindow.document.close();
    } else {
      alert("Could not open print window. Please check your pop-up blocker settings.");
    }
  }, []);

  const handleEdit = useCallback((image: GeneratedImage) => {
    const fullPrompt = image.prompt.substring(image.prompt.indexOf(': ') + 2);
    let foundCategory = CATEGORIES[0];
    let foundCustomPrompt = fullPrompt;

    for (const cat of CATEGORIES) {
      if (fullPrompt.startsWith(cat)) {
        foundCategory = cat;
        foundCustomPrompt = fullPrompt.substring(cat.length).replace(/^,\s*/, '');
        break;
      }
    }

    setCategory(foundCategory);
    setCustomPrompt(foundCustomPrompt);
    setNumPages(1); // Default to 1 to avoid accidental mass generation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h2 
            className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 mb-2"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(255, 215, 0, 0.5)' }}
          >
            Shofan
          </h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            AI Coloring Page Creator
          </h1>
          <p className="mt-2 text-slate-400 max-w-2xl mx-auto">
            Unleash your imagination! Create unique, high-quality coloring pages with the power of artificial intelligence.
          </p>
        </header>

        <main>
          <Controls
            paperSize={paperSize}
            setPaperSize={setPaperSize}
            category={category}
            setCategory={setCategory}
            numPages={numPages}
            setNumPages={setNumPages}
            customPrompt={customPrompt}
            setCustomPrompt={setCustomPrompt}
            isLoading={isLoading}
            onGenerate={handleGenerate}
          />

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-slate-200 mb-4">Your Creations</h2>
            <ImageGrid 
              images={generatedImages} 
              onDelete={handleDelete} 
              onEdit={handleEdit}
              onPrint={handlePrint}
              onDownload={handleDownload}
              isLoading={isLoading} 
            />
             {isLoading && (
              <div className="text-center py-10">
                 <div className="inline-flex items-center space-x-3 bg-slate-800 p-4 rounded-lg">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
                    <span className="text-slate-300 font-medium">Generating your masterpieces...</span>
                 </div>
              </div>
            )}
          </div>
        </main>
        
        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Powered by Google Gemini. Built with React & Tailwind CSS.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;