
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Message, MessageAuthor } from '../types';

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { author: MessageAuthor.AI, text: "Hi! I'm Gemini. Ask me anything about the game or the world!" },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { author: MessageAuthor.USER, text: input };
    setMessages(prev => [...prev, userMessage, { author: MessageAuthor.AI, text: '', isLoading: true }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userMessage.text,
      });

      const aiResponseText = response.text;
      
      setMessages(prev => {
        const newMessages = [...prev];
        const lastMessage = newMessages[newMessages.length - 1];
        if (lastMessage.author === MessageAuthor.AI && lastMessage.isLoading) {
            lastMessage.text = aiResponseText;
            lastMessage.isLoading = false;
        }
        return newMessages;
      });

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        setMessages(prev => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage.author === MessageAuthor.AI && lastMessage.isLoading) {
                lastMessage.text = "Sorry, I ran into a problem. Please try again.";
                lastMessage.isLoading = false;
            }
            return newMessages;
        });
    } finally {
      setIsLoading(false);
    }
  };
  
  const LoadingDots: React.FC = () => (
    <div className="flex items-center space-x-1 p-2">
      <div className="w-2 h-2 bg-[#c4cfa1] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-[#c4cfa1] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-[#c4cfa1] rounded-full animate-bounce"></div>
    </div>
  );

  return (
    <div className="flex flex-col h-[400px] sm:h-[450px] md:h-[500px] lg:h-full w-full">
      <div className="flex-grow overflow-y-auto pr-2 space-y-3">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end ${msg.author === MessageAuthor.USER ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-2 rounded-md max-w-[85%] text-xs leading-relaxed ${
                msg.author === MessageAuthor.USER 
                ? 'bg-[#c4cfa1] text-[#0f380f] border-2 border-[#306230]'
                : 'bg-[#0f380f] text-[#c4cfa1]'
            }`}>
              {msg.isLoading ? <LoadingDots /> : msg.text.split('\n').map((line, i) => <p key={i}>{line || '\u00A0'}</p>)}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage} className="mt-4 flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          disabled={isLoading}
          className="flex-grow bg-[#c4cfa1] border-2 border-black text-[#0f380f] px-3 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#0f380f] placeholder:text-[#306230] text-xs"
          aria-label="Chat input"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#0f380f] text-[#c4cfa1] px-4 py-2 rounded-r-md border-y-2 border-r-2 border-black hover:bg-opacity-80 disabled:opacity-50 font-bold"
          aria-label="Send message"
        >
          &gt;
        </button>
      </form>
    </div>
  );
};

export default Chatbot;
