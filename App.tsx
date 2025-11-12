
import React from 'react';
import Game from './components/Game';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <main className="bg-[#0f380f] min-h-screen text-[#306230] p-4 sm:p-6 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-[#c4cfa1] p-4 sm:p-6 rounded-lg shadow-2xl border-4 border-black">
        <header className="text-center mb-4">
          <h1 className="text-2xl sm:text-3xl text-[#0f380f] tracking-wider">GEMINI SNAKE</h1>
          <p className="text-xs text-[#306230]">NOKIA 1100 EDITION</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Game Section */}
          <div className="lg:w-1/2 flex flex-col items-center">
            <Game />
          </div>

          {/* Chatbot Section */}
          <div className="lg:w-1/2 flex flex-col">
             <div className="bg-[#9bbc0f] p-3 rounded-md border-2 border-black flex-grow">
               <h2 className="text-center mb-2 text-sm text-[#0f380f]">AI ASSISTANT</h2>
                <Chatbot />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
