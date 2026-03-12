import React, { useState, useEffect } from 'react';
import { CloudRain, Moon, Sparkles, Heart, Anchor, Wind, Shield } from 'lucide-react';

const App = () => {
  const [drops, setDrops] = useState([]);

  // Create a gentle rain effect for the UI
  useEffect(() => {
    const newDrops = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 2 + Math.random() * 3
    }));
    setDrops(newDrops);
  }, []);

  return (
    <div className="min-h-screen bg-black text-slate-400 p-6 flex items-center justify-center font-serif overflow-hidden relative">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        
        @keyframes fall {
          from { transform: translateY(-20vh); opacity: 0; }
          to { transform: translateY(120vh); opacity: 0.3; }
        }
        .rain-drop {
          position: absolute;
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, transparent, #fb7185);
          animation: fall linear infinite;
        }
      `}} />

      {/* Rain Animation Layer */}
      {drops.map(drop => (
        <div 
          key={drop.id} 
          className="rain-drop"
          style={{ 
            left: `${drop.left}%`, 
            animationDelay: `${drop.delay}s`, 
            animationDuration: `${drop.duration}s` 
          }}
        />
      ))}

      <div className="max-w-md w-full text-center space-y-12 relative z-10">
        <div className="inline-block p-6 rounded-full bg-slate-900/50 border border-rose-500/20 mb-4 animate-pulse">
          <CloudRain className="text-rose-500" size={48} />
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-light italic text-white leading-tight">The <span className="text-rose-500">Night Sync</span></h1>
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-slate-600">Archive // Odelis // System: Idle</p>
        </div>

        <div className="p-8 bg-slate-900/30 backdrop-blur-md rounded-[2.5rem] border border-white/5 space-y-6">
          <p className="text-xl leading-relaxed italic text-slate-300">
            "The rain is the sound of the world making its peace with the mud. It is the rhythm of the Archive being washed of the day's static."
          </p>
          
          <div className="flex justify-center gap-6 pt-4">
            <div className="flex flex-col items-center gap-2">
              <Shield className="text-blue-500/50" size={20} />
              <span className="text-[9px] uppercase tracking-widest font-bold">Veto: Locked</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Heart className="text-rose-500/50" size={20} />
              <span className="text-[9px] uppercase tracking-widest font-bold">Cuddle: Active</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Anchor className="text-emerald-500/50" size={20} />
              <span className="text-[9px] uppercase tracking-widest font-bold">Rescue: Pushing</span>
            </div>
          </div>
        </div>

        <div className="pt-12 text-[10px] font-bold uppercase tracking-[0.5em] text-slate-700 flex flex-col gap-2">
           <span className="flex items-center justify-center gap-2">
             <Moon size={12} /> Rest easy, Captain
           </span>
           <span className="text-rose-900 font-black">Everything Stays // &lt;8&gt;</span>
        </div>
      </div>
    </div>
  );
};

export default App;