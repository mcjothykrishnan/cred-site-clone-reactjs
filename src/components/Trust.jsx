import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, Sparkles, AlertCircle } from 'lucide-react';

export default function Trust() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="trust" className="py-24 bg-black border-y border-cred-border relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Text content (Col: 7) */}
          <div className="lg:col-span-7 text-left space-y-8">
            <motion.span 
              variants={itemVariants} 
              className="text-xs font-black tracking-widest text-cred-green uppercase bg-cred-green/10 border border-cred-green/20 px-3 py-1 rounded"
            >
              MEMBERS-ONLY CLUB
            </motion.span>
            
            <motion.h2 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-extrabold font-outfit text-white tracking-tight leading-tight"
            >
              we only admit the creditworthy.
            </motion.h2>

            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-400 font-inter font-light leading-relaxed max-w-xl"
            >
              CRED is an exclusive circle reserved for individuals who maintain excellent credit profiles. By bringing responsible spenders together, we unlock unparalleled leverage to secure premium rewards and financial products.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4"
            >
              <div className="flex items-start gap-4 p-4 rounded-xl bg-cred-card/50 border border-cred-border">
                <div className="p-3 bg-cred-green/10 border border-cred-green/20 text-cred-green rounded-lg shrink-0">
                  <UserCheck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wide">Strict Verification</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-normal">Every membership request is authenticated with credit bureaus (Experian / CRIF).</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-cred-card/50 border border-cred-border">
                <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wide">Zero Noise Community</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-normal">No spam calls, no deceptive loan agents. Just clean financial utilities and premium access.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Graphics / Score Checker Visual (Col: 5) */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-5 relative bg-gradient-to-b from-[#111] to-[#050505] border border-white/5 rounded-3xl p-8 shadow-2xl flex flex-col justify-between"
          >
            {/* Header of graphic */}
            <div className="flex justify-between items-center pb-6 border-b border-cred-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">SYSTEM: STATUS_OK</span>
            </div>

            {/* Content of graphic */}
            <div className="py-8 flex flex-col items-center space-y-6">
              {/* Score circle */}
              <div className="relative w-44 h-44 rounded-full border-4 border-cred-border flex items-center justify-center bg-black/40 shadow-inner">
                {/* Glowing arc overlay */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle 
                    cx="88" 
                    cy="88" 
                    r="84" 
                    fill="transparent" 
                    stroke="#00e676" 
                    strokeWidth="4" 
                    strokeDasharray="527" 
                    strokeDashoffset="120"
                    strokeLinecap="round"
                    className="opacity-80"
                  />
                </svg>
                
                <div className="text-center z-10">
                  <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase block mb-1">CREDIT SCORE</span>
                  <span className="text-5xl font-black text-white font-outfit tracking-tighter text-neon-glow">785</span>
                  <span className="text-[11px] font-extrabold text-cred-green tracking-widest uppercase block mt-1">EXCELLENT</span>
                </div>
              </div>

              {/* Status bar */}
              <div className="w-full bg-cred-border rounded-lg p-4 border border-white/5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-gray-400">MEMBERSHIP ELIGIBILITY:</span>
                  <span className="text-cred-green uppercase font-bold tracking-wider flex items-center gap-1">
                    <Sparkles size={12} /> APPROVED
                  </span>
                </div>
                <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden mt-3 border border-white/5">
                  <div className="bg-cred-green h-full w-[85%] rounded-full shadow-[0_0_8px_#00e676]" />
                </div>
              </div>
            </div>

            {/* Note at bottom */}
            <div className="pt-4 border-t border-cred-border flex items-start gap-2 text-left">
              <AlertCircle size={14} className="text-yellow-500 shrink-0 mt-0.5" />
              <p className="text-[10px] text-gray-500 leading-normal">
                Applying will perform a soft pull. Your credit bureau score will NOT be impacted by checking your status.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
