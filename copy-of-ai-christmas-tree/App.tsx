import React, { useState } from 'react';
import { Snowfall } from './components/Snowfall';
import { Tree } from './components/Tree';
import { ChatPanel } from './components/ChatPanel';
import { Lightbulb, LightbulbOff, Music } from 'lucide-react';

const App: React.FC = () => {
  const [lightsOn, setLightsOn] = useState(true);
  
  return (
    <div className="relative min-h-screen w-full flex flex-col md:flex-row overflow-hidden">
      {/* Background Ambience */}
      <Snowfall />
      
      {/* Main Content Container */}
      <main className="relative z-10 w-full h-screen flex flex-col md:flex-row p-4 md:p-8 gap-6">
        
        {/* Left Side: Tree & Controls */}
        <section className="flex-1 flex flex-col items-center justify-center relative min-h-[50vh]">
          
          <div className="absolute top-4 left-4 md:left-8 flex gap-4 z-50">
            <button 
              onClick={() => setLightsOn(!lightsOn)}
              className={`p-3 rounded-full transition-all duration-300 shadow-lg ${
                lightsOn 
                  ? 'bg-yellow-400 text-yellow-900 hover:bg-yellow-300 shadow-yellow-400/50' 
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              }`}
              title="Toggle Lights"
            >
              {lightsOn ? <Lightbulb size={24} /> : <LightbulbOff size={24} />}
            </button>
            
            {/* Decorative Music Button (Visual only for this demo) */}
            <button 
              className="p-3 rounded-full bg-red-600 text-white hover:bg-red-500 transition-all duration-300 shadow-lg shadow-red-600/30"
              title="Jingle Bells (Visual Demo)"
            >
              <Music size={24} />
            </button>
          </div>

          {/* The Tree */}
          <div className="w-full h-full max-w-lg mt-10 md:mt-0">
             <Tree lightsOn={lightsOn} />
          </div>

          <div className="absolute bottom-4 text-center font-christmas text-3xl md:text-5xl text-gold drop-shadow-md animate-float">
            Merry Christmas
          </div>
        </section>

        {/* Right Side: Chat Interface */}
        <section className="flex-1 h-[40vh] md:h-auto md:max-w-md w-full mx-auto pb-4 md:pb-0">
          <ChatPanel />
        </section>
      </main>
    </div>
  );
};

export default App;