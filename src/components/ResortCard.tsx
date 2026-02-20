import React from 'react';
import { Resort } from '../types';
import { Star, MapPin, Plane, Ship, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ResortCardProps {
  resort: Resort;
  onBook: (resort: Resort) => void;
}

export const ResortCard: React.FC<ResortCardProps> = ({ resort, onBook }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -12, 
        transition: { type: 'spring', stiffness: 300, damping: 20 } 
      }}
      className="bg-white rounded-[40px] overflow-hidden flex flex-col h-full group relative transition-all hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] border border-[#1A1A1A]/5"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={resort.image} 
          alt={resort.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/20 via-transparent to-transparent opacity-40" />
        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A] border border-[#1A1A1A]/5 flex items-center gap-2">
          <motion.div 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-emerald-500 rounded-full"
          />
          {resort.category}
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-serif italic text-[#1A1A1A] leading-tight">
            {resort.name}
          </h3>
          <div className="flex items-center bg-[#F5F2ED] px-2.5 py-1 rounded-full border border-[#1A1A1A]/5">
            <Star className="w-3 h-3 text-[#1A1A1A] fill-current mr-1.5" />
            <span className="text-[10px] font-bold text-[#1A1A1A]">{resort.rating}</span>
          </div>
        </div>
        
        <p className="text-[#1A1A1A]/40 text-sm mb-8 line-clamp-2 leading-relaxed font-light">
          {resort.description}
        </p>
        
        <div className="space-y-4 mb-10 flex-grow">
          <div className="flex items-center text-[10px] font-bold text-[#1A1A1A]/30 uppercase tracking-[0.2em]">
            {resort.transfer.type === 'Seaplane' ? <Plane className="w-4 h-4 mr-3 opacity-30" /> : <Ship className="w-4 h-4 mr-3 opacity-30" />}
            {resort.transfer.type} • {resort.transfer.duration}
          </div>
          <div className="flex flex-wrap gap-2">
            {resort.features.slice(0, 3).map(f => (
              <span key={f} className="text-[9px] font-bold uppercase tracking-widest bg-[#F5F2ED] text-[#1A1A1A]/40 border border-[#1A1A1A]/5 px-3 py-1.5 rounded-full">
                {f}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-6 border-t border-[#1A1A1A]/5">
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase tracking-widest text-[#1A1A1A]/20">From</span>
            <div className="flex items-baseline">
              <span className="text-2xl font-medium text-[#1A1A1A]">${resort.pricePerNight}</span>
              <span className="text-[#1A1A1A]/20 text-[9px] uppercase font-bold ml-1.5 tracking-widest">/ night</span>
            </div>
          </div>
          <button 
            onClick={() => onBook(resort)}
            className="bg-[#1A1A1A] text-white h-12 px-8 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#333333] transition-all active:scale-95 shadow-md relative overflow-hidden group"
          >
            <span className="relative z-10">Explore</span>
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
