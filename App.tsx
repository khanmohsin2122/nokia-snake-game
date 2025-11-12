
import React from 'react';
import Game from './components/Game';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <main className="bg-slate-800 min-h-screen text-slate-600 p-4 sm:p-6 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-slate-200 p-4 sm:p-6 rounded-lg shadow-2xl border-4 border-slate-900">
        <header className="text-center mb-4">
          <h1 className="text-2xl sm:text-3xl text-slate-900 tracking-wider">GEMINI SNAKE</h1>
          <p className="text-xs text-slate-600">COLOR EDITION</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Game Section */}
          <div className="lg:w-1/2 flex flex-col items-center">
            <Game />
          </div>

          {/* Chatbot Section */}
          <div className="lg:w-1/2 flex flex-col">
             <div className="bg-slate-300 p-3 rounded-md border-2 border-slate-900 flex-grow">
               <h2 className="text-center mb-2 text-sm text-slate-900">AI ASSISTANT</h2>
                <Chatbot />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
