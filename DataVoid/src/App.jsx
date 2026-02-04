import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, RefreshCcw, Trash2, Download, Activity, Maximize2, Minimize2, Palette, Type, Upload } from 'lucide-react';
import { toPng } from 'html-to-image';

const VIBES = {
  cyan: { primary: 'text-cyan-400', border: 'border-cyan-900/30', glow: 'shadow-cyan-500/20', bg: 'bg-cyan-500' },
  acid: { primary: 'text-lime-400', border: 'border-lime-900/30', glow: 'shadow-lime-500/20', bg: 'bg-lime-500' },
  blood: { primary: 'text-red-600', border: 'border-red-900/30', glow: 'shadow-red-500/20', bg: 'bg-red-600' }
};

const VOID_WORDS = ["NULL", "VOID", "ERR_77", "LOST_DATA", "SYSTEM_FAIL", "ENTROPY", "ECHO_01", "REALITY_FLAW", "STATIC"];

const App = () => {
  const [seed, setSeed] = useState(() => Date.now());
  const [customImg, setCustomImg] = useState(null);
  const [shards, setShards] = useState([]);
  const [textElements, setTextElements] = useState([]);
  const [isGhostMode, setIsGhostMode] = useState(false);
  const [currentVibe, setCurrentVibe] = useState('cyan');
  const artRef = useRef(null);
  
  const imageUrl = customImg || `https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80&sig=${seed}`;

  useEffect(() => {
    if (!isGhostMode) return;
    const interval = setInterval(() => {
      setShards((prev) => prev.map((s) => ({ ...s, opacity: s.opacity - 0.015 })).filter((s) => s.opacity > 0));
      setTextElements((prev) => prev.map((t) => ({ ...t, opacity: t.opacity - 0.01 })).filter((t) => t.opacity > 0));
    }, 120);
    return () => clearInterval(interval);
  }, [isGhostMode]);

  const addShard = () => {
    const newShard = {
      id: Date.now(),
      top: Math.random() * 80,
      height: Math.random() * 12 + 6,
      x: Math.random() * 40 - 20,
      hue: Math.random() * 360,
      bright: 1.1 + Math.random(),
      rotate: Math.random() * 12 - 6,
      scale: 1,
      opacity: 1,
    };
    setShards((prev) => [...prev, newShard]);
  };

  const addText = () => {
    const newText = {
      id: Date.now(),
      content: VOID_WORDS[Math.floor(Math.random() * VOID_WORDS.length)],
      top: 30 + Math.random() * 40,
      left: 10 + Math.random() * 20,
      rotate: Math.random() * 20 - 10,
      scale: 1,
      opacity: 1
    };
    setTextElements(prev => [...prev, newText]);
  };

  const updateScale = (id, increment, isText = false) => {
    const setter = isText ? setTextElements : setShards;
    setter(prev => prev.map(item => 
      item.id === id ? { ...item, scale: Math.max(0.1, item.scale + increment), opacity: 1 } : item
    ));
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) setCustomImg(URL.createObjectURL(file));
  };

  const exportArt = () => {
    if (!artRef.current) return;
    toPng(artRef.current, { pixelRatio: 2, cacheBust: true }).then((dataUrl) => {
      const link = document.createElement('a');
      link.download = `VOID-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    });
  };

  const theme = VIBES[currentVibe];

  return (
    <div className={`fixed inset-0 bg-black ${theme.primary} font-mono flex flex-col overflow-hidden transition-colors duration-700`}>
      
      {/* HEADER HUD - Fixed height to avoid pushing content */}
      <header className="h-24 p-4 md:p-8 flex justify-between items-start z-50 bg-gradient-to-b from-black via-black/80 to-transparent flex-shrink-0">
        <div>
          <h1 className="text-xl md:text-2xl font-black tracking-tighter italic flex items-center gap-2">
            DATA_VOID <Activity size={16} className="animate-pulse" />
          </h1>
          <div className="flex gap-2 mt-2">
            <button 
              onClick={() => setIsGhostMode(!isGhostMode)} 
              className={`cursor-pointer text-[8px] px-2 py-0.5 border transition-all uppercase tracking-widest ${isGhostMode ? `${theme.bg} text-black border-transparent shadow-[0_0_10px_rgba(255,255,255,0.5)]` : 'text-zinc-600 border-zinc-800 hover:text-white'}`}
            >
              Ghost: {isGhostMode ? 'On' : 'Off'}
            </button>
            <button onClick={() => setCurrentVibe(Object.keys(VIBES)[(Object.keys(VIBES).indexOf(currentVibe) + 1) % 3])} className="cursor-pointer text-[8px] px-2 py-0.5 border border-zinc-800 text-zinc-400 hover:border-white transition-all uppercase flex items-center gap-1">
              <Palette size={10} /> Vibe
            </button>
          </div>
        </div>
      </header>

      {/* STAGE - Flex-grow and items-center for perfect PC centering */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-8 bg-grain overflow-hidden relative">
        <div
          ref={artRef}
          className={`relative w-full aspect-[3/4] bg-zinc-950 border ${theme.border} overflow-hidden shadow-2xl transition-all duration-700 ${theme.glow}`}
          style={{ maxWidth: 'min(85vw, 420px)', maxHeight: '70vh' }}
        >
          <img src={imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale contrast-125 pointer-events-none" alt="base" />

          <AnimatePresence>
            {shards.map((shard) => (
              <motion.div
                key={shard.id}
                drag
                dragConstraints={artRef}
                onDragStart={() => setShards(prev => prev.map(s => s.id === shard.id ? {...s, opacity: 1} : s))}
                onWheel={(e) => updateScale(shard.id, e.deltaY > 0 ? -0.1 : 0.1)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: shard.opacity, scale: shard.scale }}
                exit={{ opacity: 0, filter: 'blur(15px)' }}
                className="absolute left-0 w-full overflow-hidden mix-blend-screen z-10 group touch-none cursor-move"
                style={{ top: `${shard.top}%`, height: `${shard.height}%`, x: shard.x, rotate: shard.rotate }}
              >
                <div className="absolute inset-0 flex justify-between items-center px-4 opacity-0 group-hover:opacity-100 z-30 pointer-events-none transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); updateScale(shard.id, -0.15); }} className="cursor-pointer pointer-events-auto p-2 bg-black/80 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all"><Minimize2 size={14}/></button>
                  <button onClick={(e) => { e.stopPropagation(); updateScale(shard.id, 0.15); }} className="cursor-pointer pointer-events-auto p-2 bg-black/80 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all"><Maximize2 size={14}/></button>
                </div>
                <div className="w-full h-[600px] bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url(${imageUrl})`, backgroundPosition: `center ${shard.top}%`, filter: `hue-rotate(${shard.hue}deg) brightness(${shard.bright}) contrast(150%)`, marginTop: `-${shard.top}%` }} />
              </motion.div>
            ))}

            {textElements.map((txt) => (
              <motion.div
                key={txt.id}
                drag
                dragConstraints={artRef}
                onDragStart={() => setTextElements(prev => prev.map(t => t.id === txt.id ? {...t, opacity: 1} : t))}
                onWheel={(e) => updateScale(txt.id, e.deltaY > 0 ? -0.1 : 0.1, true)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: txt.opacity, scale: txt.scale }}
                className="absolute z-40 cursor-move mix-blend-difference group touch-none"
                style={{ top: `${txt.top}%`, left: `${txt.left}%`, rotate: txt.rotate }}
              >
                <div className="absolute -top-10 left-0 opacity-0 group-hover:opacity-100 flex gap-2 pointer-events-none transition-opacity">
                   <button onClick={(e) => { e.stopPropagation(); updateScale(txt.id, -0.2, true); }} className="cursor-pointer pointer-events-auto p-1 bg-white text-black rounded shadow-lg"><Minimize2 size={10}/></button>
                   <button onClick={(e) => { e.stopPropagation(); updateScale(txt.id, 0.2, true); }} className="cursor-pointer pointer-events-auto p-1 bg-white text-black rounded shadow-lg"><Maximize2 size={10}/></button>
                </div>
                <h3 className={`text-4xl md:text-6xl font-black italic tracking-tighter uppercase ${theme.primary} drop-shadow-[2px_2px_0px_rgba(255,255,255,0.3)] select-none`}>
                  {txt.content}
                </h3>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className={`absolute inset-0 w-full h-[1px] ${theme.bg} opacity-20 shadow-[0_0_15px_currentColor] animate-scan z-50 pointer-events-none`} />
        </div>
      </main>

      {/* FOOTER - Compacted for better vertical real estate on PC */}
      <footer className="h-32 flex flex-col items-center justify-center bg-gradient-to-t from-black via-black/90 to-transparent flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex gap-1 p-1 bg-zinc-900/50 rounded-2xl border border-zinc-800">
            <ControlBtn icon={<RefreshCcw size={18}/>} onClick={() => {setSeed(Date.now()); setShards([]); setTextElements([]); setCustomImg(null);}} />
            <label className="cursor-pointer p-3 text-zinc-600 hover:text-white transition-all active:scale-90">
              <Upload size={18} />
              <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
            </label>
          </div>

          <button 
            onClick={addShard} 
            className="cursor-pointer w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center bg-white text-black shadow-2xl hover:bg-white/90 active:scale-90 transition-all z-10"
          >
            <Zap size={24} fill="currentColor" />
          </button>

          <div className="flex gap-1 p-1 bg-zinc-900/50 rounded-2xl border border-zinc-800">
            <ControlBtn icon={<Type size={18}/>} onClick={addText} />
            <ControlBtn icon={<Download size={18}/>} onClick={exportArt} />
            <ControlBtn icon={<Trash2 size={18}/>} onClick={() => {setShards([]); setTextElements([])}} />
          </div>
        </div>
      </footer>
    </div>
  );
};

const ControlBtn = ({ icon, onClick }) => (
  <button onClick={onClick} className="cursor-pointer p-3 text-zinc-600 hover:text-white transition-all active:scale-90">
    {icon}
  </button>
);

export default App;