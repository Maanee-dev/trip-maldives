import React, { useState, useRef, useEffect } from 'react';
import { Message, Resort } from '../types';
import { geminiService } from '../services/geminiService';
import { Send, Bot, User, Sparkles, Loader2, Paperclip, Mic, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResortCard } from './ResortCard';
import { RESORTS } from '../data/resorts';

interface ChatInterfaceProps {
  onSelectResort: (resort: Resort) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ onSelectResort }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await geminiService.chat([...messages, userMsg]);
    
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: response.text,
      timestamp: Date.now(),
      suggestions: response.suggestions,
      recommendedResorts: response.recommendedResortIds
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full w-full relative bg-white">
      {/* Messages Area */}
      <div ref={scrollRef} className="flex-grow overflow-y-auto px-8 py-12 space-y-10 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-10 py-20"
            >
              <motion.div 
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center shadow-xl"
              >
                <Sparkles className="text-white w-8 h-8" />
              </motion.div>
              <div className="space-y-6">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-5xl font-serif italic font-light tracking-tight text-[#1A1A1A] relative overflow-hidden inline-block"
                >
                  <span className="relative z-10">Trip Maldives</span>
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                  />
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-[#1A1A1A]/40 max-w-xs mx-auto text-sm leading-relaxed font-medium"
                >
                  Your bespoke AI concierge for the world's most beautiful islands. 
                  How may I assist you today?
                </motion.p>
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-2 gap-4 w-full max-w-md px-4"
              >
                {['Honeymoon', 'Family Trip', 'Wellness', 'Adventure'].map((s, i) => (
                  <motion.button
                    key={s}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    whileHover={{ scale: 1.05, backgroundColor: '#1A1A1A', color: '#fff' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSend(s)}
                    className="p-5 bg-[#F5F2ED] border border-[#1A1A1A]/5 rounded-3xl transition-all text-xs font-bold uppercase tracking-widest text-[#1A1A1A]/60 relative overflow-hidden group"
                  >
                    <span className="relative z-10">{s}</span>
                    <motion.div 
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                    />
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>
          ) : (
            messages.map((msg, idx) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  type: 'spring', 
                  damping: 20, 
                  stiffness: 100,
                  delay: 0.05 
                }}
                className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-6 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center border transition-all ${
                      msg.role === 'user' 
                        ? 'bg-[#F5F2ED] border-[#1A1A1A]/5 text-[#1A1A1A]' 
                        : 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow-lg'
                    }`}
                  >
                    {msg.role === 'user' ? <User size={18} /> : <Sparkles size={18} />}
                  </motion.div>
                  
                  <div className={`flex flex-col gap-3 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    {!msg.role.includes('user') && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[9px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/20 ml-1 relative overflow-hidden inline-block"
                      >
                        <span className="relative z-10">Concierge</span>
                        <motion.div 
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                        />
                      </motion.div>
                    )}
                    <motion.div 
                      layout
                      className={`px-7 py-5 rounded-[32px] text-[15px] leading-relaxed ${
                        msg.role === 'user' 
                          ? 'bg-[#F5F2ED] text-[#1A1A1A] border border-[#1A1A1A]/5 rounded-tr-none' 
                          : 'bg-white text-[#1A1A1A] border border-[#1A1A1A]/5 rounded-tl-none shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </motion.div>

                    {/* Recommended Resorts - Grid Layout */}
                    {msg.recommendedResorts && msg.recommendedResorts.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 w-full max-w-2xl">
                        {msg.recommendedResorts.map((id, i) => {
                          const resort = RESORTS.find(r => r.id === id);
                          return resort ? (
                            <motion.div
                              key={id}
                              initial={{ opacity: 0, y: 30, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ 
                                type: 'spring',
                                damping: 20,
                                stiffness: 100,
                                delay: 0.2 + (i * 0.15) 
                              }}
                            >
                              <ResortCard resort={resort} onBook={onSelectResort} />
                            </motion.div>
                          ) : null;
                        })}
                      </div>
                    )}

                    {/* Suggestions - Pill Buttons */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {msg.suggestions.map((s, i) => (
                          <motion.button
                            key={s}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + (i * 0.05) }}
                            whileHover={{ scale: 1.05, backgroundColor: '#1A1A1A', color: '#fff' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleSend(s)}
                            className="text-[10px] bg-white text-[#1A1A1A]/40 border border-[#1A1A1A]/10 px-5 py-2.5 rounded-full transition-all font-bold uppercase tracking-widest"
                          >
                            {s}
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start gap-6"
          >
            <motion.div 
              animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
              }}
              className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white shadow-lg relative overflow-hidden"
            >
              <Sparkles size={18} />
              <motion.div 
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            </motion.div>
            <div className="flex items-center gap-3 text-[#1A1A1A]/30 italic text-sm font-serif">
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Concierge is curating...
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="px-8 pb-10 pt-4 bg-white border-t border-[#1A1A1A]/5">
        <div className="max-w-3xl mx-auto relative">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            className="bg-[#F5F2ED] rounded-[32px] p-3 flex flex-col gap-2 border border-[#1A1A1A]/5 focus-within:border-[#1A1A1A]/20 transition-all"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(input);
                }
              }}
              placeholder="Message your island concierge..."
              rows={1}
              className="w-full bg-transparent border-none py-4 px-5 text-[#1A1A1A] placeholder-[#1A1A1A]/20 focus:outline-none resize-none min-h-[56px] max-h-[200px] font-medium"
            />
            
            <div className="flex items-center justify-between px-3 pb-2">
              <div className="flex items-center gap-2">
                <button type="button" className="p-2.5 text-[#1A1A1A]/20 hover:text-[#1A1A1A] hover:bg-white/50 rounded-xl transition-all">
                  <Paperclip size={18} />
                </button>
                <button type="button" className="p-2.5 text-[#1A1A1A]/20 hover:text-[#1A1A1A] hover:bg-white/50 rounded-xl transition-all">
                  <Globe size={18} />
                </button>
              </div>
              
              <motion.button
                type="submit"
                disabled={!input.trim() || isLoading}
                animate={input.trim() && !isLoading ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all shadow-sm relative overflow-hidden ${
                  input.trim() && !isLoading 
                    ? 'bg-[#1A1A1A] text-white' 
                    : 'bg-[#1A1A1A]/5 text-[#1A1A1A]/10'
                }`}
              >
                <Send size={18} className="relative z-10" />
                {input.trim() && !isLoading && (
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                  />
                )}
              </motion.button>
            </div>
          </form>
          
          <div className="text-[10px] text-[#1A1A1A]/20 text-center mt-4 font-bold uppercase tracking-[0.2em] relative overflow-hidden inline-block mx-auto w-full">
            <span className="relative z-10">Bespoke AI Concierge • Trip Maldives</span>
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
