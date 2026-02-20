import React, { useState } from 'react';
import { Resort } from '../types';
import { X, Calendar, Users, CreditCard, CheckCircle2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingModalProps {
  resort: Resort | null;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ resort, onClose }) => {
  const [step, setStep] = useState<'details' | 'confirm' | 'success'>('details');
  const [guests, setGuests] = useState(2);
  const [nights, setNights] = useState(5);

  if (!resort) return null;

  const subtotal = resort.pricePerNight * nights;
  const transferTotal = resort.transfer.price * guests;
  const tax = (subtotal + transferTotal) * 0.26; // 16% GST + 10% Service Charge
  const total = subtotal + transferTotal + tax;

  const handleConfirm = () => {
    setStep('confirm');
    setTimeout(() => setStep('success'), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 100, rotateX: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 100, rotateX: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 150 }}
          className="relative w-full max-w-xl bg-[#0d0d0d] border border-white/10 rounded-[40px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] perspective-1000"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-white/30 hover:text-white transition-colors z-10 p-2 hover:bg-white/5 rounded-full"
          >
            <X size={20} />
          </button>

          {step === 'details' && (
            <div className="p-10">
              <div className="mb-8">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/30">Reservation</span>
                <div className="text-3xl font-serif italic text-[#1A1A1A] mt-2 relative overflow-hidden inline-block">
                  <span className="relative z-10">Secure your escape</span>
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                  />
                </div>
                <p className="text-[#1A1A1A]/40 text-sm mt-1">{resort.name}</p>
              </div>

              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Guests</label>
                    <div className="flex items-center bg-white/[0.03] border border-white/10 rounded-2xl p-4 focus-within:border-white/20 transition-all">
                      <Users className="w-4 h-4 text-white/30 mr-3" />
                      <input 
                        type="number" 
                        value={guests} 
                        onChange={(e) => setGuests(parseInt(e.target.value))}
                        className="bg-transparent text-white w-full focus:outline-none font-medium"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold ml-1">Nights</label>
                    <div className="flex items-center bg-white/[0.03] border border-white/10 rounded-2xl p-4 focus-within:border-white/20 transition-all">
                      <Calendar className="w-4 h-4 text-white/30 mr-3" />
                      <input 
                        type="number" 
                        value={nights} 
                        onChange={(e) => setNights(parseInt(e.target.value))}
                        className="bg-transparent text-white w-full focus:outline-none font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-[32px] p-8 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Accommodation ({nights} nights)</span>
                    <span className="text-white font-medium">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">{resort.transfer.type} Transfer (x{guests})</span>
                    <span className="text-white font-medium">${transferTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Taxes & Fees (26%)</span>
                    <span className="text-white font-medium">${tax.toLocaleString()}</span>
                  </div>
                  <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                    <span className="text-white/60 font-medium">Total Trip Cost</span>
                    <span className="text-3xl font-bold text-white tracking-tight">${total.toLocaleString()}</span>
                  </div>
                </div>

                <button 
                  onClick={handleConfirm}
                  className="w-full bg-white text-black h-16 rounded-[24px] font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-all active:scale-[0.98] flex items-center justify-center shadow-xl relative overflow-hidden group"
                >
                  <div className="flex items-center relative z-10">
                    <CreditCard className="w-4 h-4 mr-3" />
                    Confirm Reservation
                  </div>
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent pointer-events-none"
                  />
                </button>
              </div>
            </div>
          )}

          {step === 'confirm' && (
            <div className="p-20 flex flex-col items-center justify-center text-center space-y-8">
              <div className="relative">
                <Loader2 className="w-16 h-16 text-white animate-spin opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white animate-pulse" />
                </div>
              </div>
              <div>
                <div className="text-2xl font-serif italic text-white relative overflow-hidden inline-block">
                  <span className="relative z-10">Securing your villa</span>
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                  />
                </div>
                <p className="text-white/40 text-sm mt-3 max-w-xs mx-auto">Connecting to {resort.name} global reservation system...</p>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="p-16 flex flex-col items-center justify-center text-center space-y-10">
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20 relative overflow-hidden"
              >
                <CheckCircle2 className="w-12 h-12 text-emerald-500 relative z-10" />
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent pointer-events-none"
                />
              </motion.div>
              <div className="space-y-4">
                <div className="text-3xl font-serif italic text-white relative overflow-hidden inline-block">
                  <span className="relative z-10">Island Awaits</span>
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                  />
                </div>
                <p className="text-white/40 text-sm max-w-xs mx-auto leading-relaxed">
                  Your reservation at {resort.name} is confirmed. <br />
                  A curated itinerary has been sent to your premium account.
                </p>
              </div>
              <button 
                onClick={onClose}
                className="bg-white/5 text-[#1A1A1A]/60 px-10 py-4 rounded-full hover:bg-white/10 hover:text-[#1A1A1A] transition-all text-xs font-bold uppercase tracking-widest border border-[#1A1A1A]/5 relative overflow-hidden group"
              >
                <span className="relative z-10">Return to Concierge</span>
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const Loader2 = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
);
