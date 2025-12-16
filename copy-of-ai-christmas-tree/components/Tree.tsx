import React, { useMemo } from 'react';
import { OrnamentColor } from '../types';

interface TreeProps {
  lightsOn: boolean;
}

export const Tree: React.FC<TreeProps> = ({ lightsOn }) => {
  
  // Memoize ornament positions so they don't jump around on re-renders
  const ornaments = useMemo(() => {
    const positions = [];
    const colors = Object.values(OrnamentColor);
    
    // Generate positions for different layers
    // Layer 1 (Top)
    for(let i=0; i<3; i++) positions.push({ layer: 1, left: 20 + Math.random() * 60, color: colors[Math.floor(Math.random() * colors.length)] });
    // Layer 2
    for(let i=0; i<6; i++) positions.push({ layer: 2, left: 15 + Math.random() * 70, color: colors[Math.floor(Math.random() * colors.length)] });
    // Layer 3 (Bottom)
    for(let i=0; i<9; i++) positions.push({ layer: 3, left: 10 + Math.random() * 80, color: colors[Math.floor(Math.random() * colors.length)] });
    
    return positions;
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-end pb-12 z-10 transition-transform hover:scale-105 duration-700">
      
      {/* Star */}
      <div className={`absolute top-[10%] z-50 text-6xl text-gold drop-shadow-[0_0_15px_rgba(255,215,0,0.8)] ${lightsOn ? 'animate-pulse' : ''}`}>
        ★
      </div>

      {/* Tree Layers - Using Borders for Triangles */}
      
      {/* Top Layer */}
      <div className="relative z-30 -mb-8">
         <div className="w-0 h-0 border-l-[60px] border-r-[60px] border-b-[100px] border-l-transparent border-r-transparent border-b-[#1e4d2b] filter drop-shadow-lg" />
         {ornaments.filter(o => o.layer === 1).map((o, i) => (
             <div key={`l1-${i}`} 
                  className={`absolute w-3 h-3 rounded-full ${o.color} shadow-sm`}
                  style={{ top: `${30 + Math.random() * 50}%`, left: `${o.left - 30}%` }} // Approximate positioning
             />
         ))}
      </div>

      {/* Middle Layer */}
      <div className="relative z-20 -mb-8">
        <div className="w-0 h-0 border-l-[90px] border-r-[90px] border-b-[140px] border-l-transparent border-r-transparent border-b-[#163e21] filter drop-shadow-lg" />
        {ornaments.filter(o => o.layer === 2).map((o, i) => (
             <div key={`l2-${i}`} 
                  className={`absolute w-4 h-4 rounded-full ${o.color} shadow-md`}
                  style={{ top: `${30 + Math.random() * 50}%`, left: `${o.left - 45}%` }}
             />
         ))}
      </div>

      {/* Bottom Layer */}
      <div className="relative z-10">
        <div className="w-0 h-0 border-l-[120px] border-r-[120px] border-b-[180px] border-l-transparent border-r-transparent border-b-[#0f2b16] filter drop-shadow-lg" />
         {ornaments.filter(o => o.layer === 3).map((o, i) => (
             <div key={`l3-${i}`} 
                  className={`absolute w-5 h-5 rounded-full ${o.color} shadow-lg`}
                  style={{ top: `${30 + Math.random() * 50}%`, left: `${o.left - 60}%` }}
             />
         ))}
      </div>

      {/* Trunk */}
      <div className="w-12 h-16 bg-gradient-to-b from-[#3e2723] to-[#281815] rounded-b-lg shadow-2xl z-0" />
      
      {/* Snow on ground */}
      <div className="absolute bottom-0 w-[150%] h-24 bg-white rounded-[50%] blur-md opacity-90 translate-y-12 z-0" />

      {/* Lights Overlay */}
      {lightsOn && (
        <div className="absolute inset-0 pointer-events-none z-40">
           {/* Randomly placed lights */}
           {Array.from({ length: 30 }).map((_, i) => (
             <div 
                key={`light-${i}`}
                className="absolute w-2 h-2 rounded-full bg-yellow-200 shadow-[0_0_10px_rgba(255,255,0,0.8)] animate-twinkle"
                style={{
                  top: `${15 + Math.random() * 60}%`,
                  left: `${35 + Math.random() * 30}%`,
                  animationDelay: `${Math.random() * 2}s`
                }}
             />
           ))}
        </div>
      )}
    </div>
  );
};