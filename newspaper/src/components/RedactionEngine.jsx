import React, { useState, useMemo} from 'react';

const Word = ({ word }) => {
  const [isRedacted, setIsRedacted] = useState(false);

  return (
    <span
      onClick={() => setIsRedacted(!isRedacted)}
      className={`relative cursor-pointer select-none px-1 py-0.5 mx-0.5 transition-colors duration-100 font-['Special_Elite']
        ${isRedacted ? 'bg-stone-900 text-stone-900' : 'hover:bg-yellow-200/50'}`}
    >
      {word}
    </span>
  );
};

const RedactionEngine = ({ text, title }) => {
  const words = useMemo(() => text.split(/\s+/), [text]);

  return (
    <div className="relative max-w-2xl mx-auto p-12 bg-[#f4f1ea] shadow-2xl border-stone-300 border">
      {/* Decorative Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />

      {/* Newspaper Header */}
      <div className="text-center border-b-2 border-stone-800 mb-8 pb-4 relative z-10">
        <h2 className="font-['Playfair_Display'] text-5xl font-black uppercase tracking-tighter mb-2 italic">
          {title || "The Redacted Daily"}
        </h2>
        <div className="flex justify-between text-[10px] font-mono uppercase text-stone-600 tracking-widest">
          <span>Edition 2026.02.04</span>
          <span>Price: Your Sanity</span>
        </div>
      </div>

      {/* Text Body */}
      <div className="flex flex-wrap leading-relaxed text-xl text-stone-800 relative z-10">
        {words.map((w, i) => (
          <Word key={`${w}-${i}`} word={w} />
        ))}
      </div>
    </div>
  );
};

export default RedactionEngine;