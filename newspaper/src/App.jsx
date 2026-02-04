import { useRef } from 'react';
import { toPng } from 'html-to-image';
import { useNewspaper } from './hooks/useNewspaper';
import RedactionEngine from './components/RedactionEngine';

function App() {
  const { text, title, loading, fetchRandomPaper } = useNewspaper();
  const artRef = useRef(null);

  const downloadArt = () => {
    if (artRef.current === null) return;
    toPng(artRef.current, { pixelRatio: 2 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `redacted-${title.toLowerCase()}.png`;
        link.href = dataUrl;
        link.click();
      });
  };

  return (
    <div className="bg-stone-200 min-h-screen p-4 md:p-12 text-stone-900 font-serif">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-black uppercase tracking-[0.2em]">The Tired Artist</h1>
            <p className="text-stone-500 italic">Click words to hide them. Save the poetry that remains.</p>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={fetchRandomPaper}
              className="px-6 py-2 bg-stone-900 text-stone-100 hover:bg-stone-700 transition-all font-bold uppercase text-xs tracking-widest"
            >
              {loading ? "Searching..." : "New Fragment"}
            </button>
            {text && (
              <button 
                onClick={downloadArt}
                className="px-6 py-2 border-2 border-stone-900 font-bold hover:bg-stone-900 hover:text-white transition-all uppercase text-xs tracking-widest"
              >
                Export PNG
              </button>
            )}
          </div>
        </header>

        <main ref={artRef} className="flex justify-center">
          {text ? <RedactionEngine text={text} title={title} /> : (
            <div className="h-96 w-full border-4 border-dashed border-stone-400 flex items-center justify-center text-stone-500 italic">
              The page is blank. Click 'New Fragment' to begin.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;