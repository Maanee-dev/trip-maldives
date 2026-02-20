import React, { useState } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { BookingModal } from './components/BookingModal';
import { Resort } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Palmtree, Plus, MessageSquare, History, Settings, User, PanelLeftClose, PanelLeftOpen, LogOut, ShieldCheck } from 'lucide-react';

type AuthScreen = 'none' | 'login' | 'signup';

export default function App() {
  const [selectedResort, setSelectedResort] = useState<Resort | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [authScreen, setAuthScreen] = useState<AuthScreen>('none');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-[#F5F2ED] text-[#1A1A1A] font-sans overflow-hidden relative">
      {/* Noise Overlay */}
      <div className="noise" />

      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-[#E8E4D9] rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#E0DBCF] rounded-full blur-[100px]" 
        />
      </div>

      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="hidden md:flex flex-col bg-white/60 backdrop-blur-3xl border-r border-[#1A1A1A]/5 z-20 overflow-hidden"
          >
            <div className="p-6 flex flex-col h-full w-[300px]">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center space-x-3">
                  <motion.div 
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-8 h-8 bg-[#1A1A1A] rounded-full flex items-center justify-center"
                  >
                    <Palmtree className="text-white w-4 h-4" />
                  </motion.div>
                  <div className="text-xs font-bold uppercase tracking-[0.3em] relative overflow-hidden inline-block">
                    <span className="relative z-10">Trip Maldives</span>
                    <motion.div 
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                    />
                  </div>
                </div>
                <button onClick={toggleSidebar} className="p-2 hover:bg-[#1A1A1A]/5 rounded-xl transition-all text-[#1A1A1A]/40 hover:text-[#1A1A1A]">
                  <PanelLeftClose size={18} />
                </button>
              </div>

              <button className="flex items-center justify-between w-full p-4 rounded-2xl bg-[#1A1A1A] text-white hover:bg-[#333333] transition-all group active:scale-[0.98] shadow-lg mb-8 relative overflow-hidden">
                <div className="flex items-center gap-3 relative z-10">
                  <Plus className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">New Escape</span>
                </div>
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none"
                />
              </button>

              <div className="flex-grow overflow-y-auto space-y-2 scrollbar-hide">
                <div className="px-3 py-2 text-[9px] font-bold text-[#1A1A1A]/20 uppercase tracking-[0.3em]">Recent Escapes</div>
                <button className="flex items-center gap-3 w-full p-3 px-4 rounded-xl hover:bg-[#1A1A1A]/5 text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-all group relative overflow-hidden">
                  <MessageSquare className="w-4 h-4 opacity-30 group-hover:opacity-100 relative z-10" />
                  <span className="truncate font-medium relative z-10">Honeymoon in Soneva</span>
                  <motion.div 
                    whileHover={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100"
                  />
                </button>
                <button className="flex items-center gap-3 w-full p-3 px-4 rounded-xl hover:bg-[#1A1A1A]/5 text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-all group relative overflow-hidden">
                  <MessageSquare className="w-4 h-4 opacity-30 group-hover:opacity-100 relative z-10" />
                  <span className="truncate font-medium relative z-10">Family Wellness Retreat</span>
                  <motion.div 
                    whileHover={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100"
                  />
                </button>
              </div>

              <div className="mt-auto pt-6 border-t border-[#1A1A1A]/5 space-y-2">
                <button className="flex items-center gap-3 w-full p-3 px-4 rounded-xl hover:bg-[#1A1A1A]/5 text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-all relative overflow-hidden group">
                  <History className="w-4 h-4 opacity-30 relative z-10" />
                  <span className="font-medium relative z-10">History</span>
                  <motion.div 
                    whileHover={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100"
                  />
                </button>
                <button 
                  onClick={() => setShowSettings(true)}
                  className="flex items-center gap-3 w-full p-3 px-4 rounded-xl hover:bg-[#1A1A1A]/5 text-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-all relative overflow-hidden group"
                >
                  <Settings className="w-4 h-4 opacity-30 relative z-10" />
                  <span className="font-medium relative z-10">Settings</span>
                  <motion.div 
                    whileHover={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100"
                  />
                </button>
                
                {isLoggedIn ? (
                  <div className="p-4 mt-4 bg-white border border-[#1A1A1A]/5 rounded-2xl flex items-center gap-4 shadow-sm relative overflow-hidden group">
                    <div className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center text-xs font-bold text-white relative z-10">
                      JD
                    </div>
                    <div className="flex flex-col flex-grow relative z-10">
                      <span className="text-sm font-bold">John Doe</span>
                      <span className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/30 font-bold">Premium</span>
                    </div>
                    <button onClick={() => setIsLoggedIn(false)} className="text-[#1A1A1A]/40 hover:text-red-500 transition-colors relative z-10">
                      <LogOut size={16} />
                    </button>
                    <motion.div 
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                    />
                  </div>
                ) : (
                  <button 
                    onClick={() => setAuthScreen('login')}
                    className="w-full p-4 mt-4 bg-[#1A1A1A]/5 border border-[#1A1A1A]/5 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#1A1A1A] hover:text-white transition-all group relative overflow-hidden"
                  >
                    <div className="flex items-center gap-3 relative z-10">
                      <User size={16} className="text-[#1A1A1A]/40 group-hover:text-white" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Sign In</span>
                    </div>
                    <motion.div 
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                    />
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <main className="flex-grow flex flex-col relative z-10 bg-white">
        {/* Header */}
        <header className="flex items-center justify-between p-6 border-b border-[#1A1A1A]/5">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <button onClick={toggleSidebar} className="p-2 hover:bg-[#1A1A1A]/5 rounded-xl transition-all text-[#1A1A1A]/40 hover:text-[#1A1A1A]">
                <PanelLeftOpen size={18} />
              </button>
            )}
            <div className="flex flex-col">
              <div className="text-[9px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/30 relative overflow-hidden inline-block">
                <span className="relative z-10">Maldives Concierge</span>
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                />
              </div>
              <span className="text-sm font-serif italic font-medium">Curating your escape</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <motion.div 
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#F5F2ED] rounded-full border border-[#1A1A1A]/5"
            >
              <ShieldCheck size={12} className="text-emerald-600" />
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#1A1A1A]/60">Verified Inventory</span>
            </motion.div>
          </div>
        </header>

        {/* Chat Interface - Full Width */}
        <div className="flex-grow overflow-hidden">
          <ChatInterface onSelectResort={(resort) => setSelectedResort(resort)} />
        </div>
      </main>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white border border-[#1A1A1A]/5 rounded-[40px] p-10 shadow-2xl"
            >
              <div className="text-3xl font-serif italic mb-8 relative overflow-hidden inline-block">
                <span className="relative z-10">Settings</span>
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                />
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-[#F5F2ED] rounded-2xl">
                  <span className="text-sm font-medium">Dark Mode</span>
                  <div className="w-10 h-5 bg-[#1A1A1A]/10 rounded-full relative">
                    <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#F5F2ED] rounded-2xl">
                  <span className="text-sm font-medium">Notifications</span>
                  <div className="w-10 h-5 bg-[#1A1A1A] rounded-full relative">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                  </div>
                </div>
                <button className="w-full py-4 bg-[#1A1A1A] text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] relative overflow-hidden group">
                  <span className="relative z-10">Save Changes</span>
                  <motion.div 
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                  />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Auth Screens */}
      <AnimatePresence>
        {authScreen !== 'none' && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAuthScreen('none')}
              className="absolute inset-0 bg-[#F5F2ED]/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.9, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 40, scale: 0.9, rotateX: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="relative w-full max-w-sm bg-white border border-[#1A1A1A]/5 rounded-[40px] p-12 shadow-2xl text-center perspective-1000"
            >
              <div className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center mx-auto mb-8">
                <Palmtree className="text-white w-8 h-8" />
              </div>
              <div className="text-3xl font-serif italic mb-2 relative overflow-hidden inline-block">
                <span className="relative z-10">{authScreen === 'login' ? 'Welcome Back' : 'Join the Escape'}</span>
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1A1A1A]/5 to-transparent pointer-events-none"
                />
              </div>
              <p className="text-[#1A1A1A]/40 text-sm mb-10">
                {authScreen === 'login' ? 'Sign in to access your curated trips' : 'Create an account for bespoke planning'}
              </p>
              
              <div className="space-y-4 mb-8">
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full p-4 bg-[#F5F2ED] border border-[#1A1A1A]/5 rounded-2xl focus:outline-none focus:border-[#1A1A1A]/20 transition-all font-medium"
                />
                <input 
                  type="password" 
                  placeholder="Password"
                  className="w-full p-4 bg-[#F5F2ED] border border-[#1A1A1A]/5 rounded-2xl focus:outline-none focus:border-[#1A1A1A]/20 transition-all font-medium"
                />
              </div>

              <button 
                onClick={() => { setIsLoggedIn(true); setAuthScreen('none'); }}
                className="w-full py-5 bg-[#1A1A1A] text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] mb-6 shadow-xl relative overflow-hidden group"
              >
                <span className="relative z-10">{authScreen === 'login' ? 'Sign In' : 'Create Account'}</span>
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                />
              </button>

              <button 
                onClick={() => setAuthScreen(authScreen === 'login' ? 'signup' : 'login')}
                className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors"
              >
                {authScreen === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <BookingModal 
        resort={selectedResort} 
        onClose={() => setSelectedResort(null)} 
      />
    </div>
  );
}
