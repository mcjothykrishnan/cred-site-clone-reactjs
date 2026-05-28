import { motion } from 'framer-motion';
import { ArrowDown, ChevronRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black flex flex-col justify-between pt-32 pb-12 overflow-hidden bg-grid-pattern">
      {/* Background gradients and visual effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-cred-green/5 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Subtle Scan Line */}
      <div className="absolute inset-0 bg-transparent overflow-hidden pointer-events-none">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-white/5 to-transparent scan-line" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-grow z-10 w-full">
        {/* Left Side text */}
        <div className="flex flex-col space-y-8 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-cred-border/80 border border-white/10 px-4 py-1.5 rounded-full w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-cred-green animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-gray-300 uppercase">
              Now accepting high-score applicants
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black font-outfit leading-tight tracking-tight text-white"
          >
            rewards for <br />
            paying your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
              credit card bills.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 font-inter font-light max-w-lg leading-relaxed"
          >
            join 15M+ members who pay card bills, track scores, win rewards, and experience exclusive perks every day.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 pt-4"
          >
            <a 
              href="#neopop" 
              className="neopop-btn-green px-8 py-4 text-sm font-extrabold tracking-widest uppercase flex items-center justify-center gap-2 text-center"
            >
              Claim Coins Now <ChevronRight size={16} />
            </a>
            <a 
              href="#features" 
              className="neopop-btn-dark px-8 py-4 text-sm font-extrabold tracking-widest uppercase flex items-center justify-center gap-2 border border-white/10 text-center"
            >
              Explore Perks <Play size={14} className="fill-white" />
            </a>
          </motion.div>
        </div>

        {/* Right Side - Floating Premium 3D Cards */}
        <div className="relative h-[450px] md:h-[600px] w-full flex items-center justify-center">
          {/* Obsidian Card (Bottom) */}
          <motion.div 
            initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
            animate={{ opacity: 1, rotate: -25, x: -80, y: 40, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
            whileHover={{ y: 20, scale: 1.05, transition: { duration: 0.3 } }}
            className="absolute w-[240px] h-[360px] md:w-[280px] md:h-[420px] rounded-2xl border border-white/10 glass-panel shadow-2xl p-6 flex flex-col justify-between select-none cursor-pointer transform bg-gradient-to-br from-[#121212] via-[#050505] to-[#151515]"
          >
            <div className="flex justify-between items-start">
              <span className="font-extrabold text-sm tracking-widest opacity-80">OBSIDIAN</span>
              <div className="w-8 h-8 rounded bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-yellow-500/30 flex items-center justify-center">
                <span className="text-[10px] text-yellow-500 font-extrabold font-outfit">VIP</span>
              </div>
            </div>
            
            <div className="my-auto py-4">
              <div className="w-12 h-9 bg-yellow-600/20 border border-yellow-600/40 rounded-md mb-6 relative">
                {/* Chip lines */}
                <div className="absolute inset-2 border-r border-b border-yellow-600/20" />
              </div>
              <div className="text-lg tracking-widest font-mono text-yellow-500">•••• •••• 9999</div>
            </div>

            <div className="flex justify-between items-end">
              <div className="text-left">
                <p className="text-[9px] text-gray-500 uppercase tracking-widest">Card Member</p>
                <p className="text-xs font-semibold text-white tracking-wide mt-1">EXCLUSIVE CLUB</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-black font-outfit text-white">C</span>
              </div>
            </div>
          </motion.div>

          {/* Platinum Silver Card (Middle) */}
          <motion.div 
            initial={{ opacity: 0, rotate: 0, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 10, x: 80, y: -40, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
            whileHover={{ y: -60, scale: 1.05, transition: { duration: 0.3 } }}
            className="absolute w-[240px] h-[360px] md:w-[280px] md:h-[420px] rounded-2xl border border-white/20 p-6 flex flex-col justify-between select-none cursor-pointer shadow-[0px_20px_50px_rgba(255,255,255,0.05)] transform bg-gradient-to-br from-[#ffffff] via-[#dcdcdc] to-[#a0a0a0] text-black"
          >
            <div className="flex justify-between items-start text-black">
              <span className="font-extrabold text-sm tracking-widest opacity-80 text-black">PLATINUM</span>
              <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center">
                <span className="text-xs font-black">C</span>
              </div>
            </div>
            
            <div className="my-auto py-4">
              <div className="w-12 h-9 bg-black/10 border border-black/20 rounded-md mb-6" />
              <div className="text-lg tracking-widest font-mono text-black font-semibold">•••• •••• 7777</div>
            </div>

            <div className="flex justify-between items-end">
              <div className="text-left">
                <p className="text-[9px] text-gray-700 uppercase tracking-widest">Card Member</p>
                <p className="text-xs font-bold text-black tracking-wide mt-1">CRED MEMBER</p>
              </div>
              <span className="font-extrabold text-2xl tracking-tighter">CRED</span>
            </div>
          </motion.div>

          {/* Holographic Green Card (Top - Floating Front) */}
          <motion.div 
            initial={{ opacity: 0, rotate: 0, scale: 0.8 }}
            animate={{ opacity: 1, rotate: -5, x: 0, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.8 }}
            whileHover={{ scale: 1.08, rotate: -2, y: -10, transition: { duration: 0.3 } }}
            className="absolute w-[240px] h-[360px] md:w-[280px] md:h-[420px] rounded-2xl border border-cred-green/30 p-6 flex flex-col justify-between select-none cursor-pointer shadow-[0px_25px_60px_rgba(0,230,118,0.15)] bg-gradient-to-br from-[#0c1a12] via-[#020b06] to-[#0d2a1b]"
          >
            <div className="flex justify-between items-start">
              <span className="font-extrabold text-sm tracking-widest text-cred-green">CRED PAY</span>
              <div className="w-8 h-8 rounded bg-cred-green/20 border border-cred-green flex items-center justify-center shadow-neopop-green">
                <span className="text-xs text-white font-extrabold font-outfit">★</span>
              </div>
            </div>
            
            <div className="my-auto py-4">
              <div className="w-12 h-9 bg-cred-green/20 border border-cred-green/40 rounded-md mb-6 relative">
                <div className="absolute inset-2 border-r border-b border-cred-green/30" />
              </div>
              <div className="text-lg tracking-widest font-mono text-cred-green">•••• •••• 8888</div>
            </div>

            <div className="flex justify-between items-end">
              <div className="text-left">
                <p className="text-[9px] text-gray-500 uppercase tracking-widest">Card Member</p>
                <p className="text-xs font-semibold text-white tracking-wide mt-1">TRUSTWORTHY ONLY</p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[8px] text-cred-green tracking-widest uppercase font-bold">score 750+</span>
                <span className="text-xl font-black font-outfit text-white leading-none">C</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="w-full flex flex-col items-center justify-center space-y-2 mt-4 z-10">
        <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">
          scroll down
        </span>
        <div className="w-6 h-10 border-2 border-cred-border rounded-full flex justify-center p-1.5">
          <motion.div 
            animate={{ 
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
