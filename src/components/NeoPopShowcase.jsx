import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Sliders, RefreshCw, Palette, Layers, Play } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function NeoPopShowcase() {
  // Playground state
  const [btnTheme, setBtnTheme] = useState('green'); // green, white, dark, custom
  const [shadowOffset, setShadowOffset] = useState(6); // 2, 4, 6, 8, 12
  const [borderWidth, setBorderWidth] = useState(2); // 1, 2, 3
  const [textText, setTextText] = useState('ENTER THE CLUB');
  const [accentColor, setAccentColor] = useState('#00e676'); // Hex values for custom theme

  // Game states
  const [chestState, setChestState] = useState('closed'); // closed, opening, opened

  const handlePlaygroundClick = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleChestClick = () => {
    if (chestState !== 'closed') return;
    setChestState('opening');
    
    // Simulate chest opening sequence
    setTimeout(() => {
      setChestState('opened');
      confetti({
        particleCount: 150,
        spread: 80,
        colors: ['#00e676', '#ffffff', '#ff4081', '#FFD700']
      });
    }, 1000);
  };

  const resetChest = () => {
    setChestState('closed');
  };

  // Shadow class mappings or inline styles
  const getButtonStyles = () => {
    const shadowColor = btnTheme === 'white' ? '#000000' : btnTheme === 'green' ? '#ffffff' : '#00e676';
    const bgColor = btnTheme === 'white' ? '#ffffff' : btnTheme === 'green' ? '#00e676' : '#0a0a0a';
    const textColor = btnTheme === 'white' ? '#000000' : btnTheme === 'green' ? '#000000' : '#ffffff';
    const borderColor = btnTheme === 'white' ? '#ffffff' : btnTheme === 'green' ? '#00e676' : '#1f1f1f';

    return {
      background: bgColor,
      color: textColor,
      borderColor: borderColor,
      borderWidth: `${borderWidth}px`,
      boxShadow: `${shadowOffset}px ${shadowOffset}px 0px 0px ${shadowColor}`,
      transform: 'translate(0px, 0px)'
    };
  };

  return (
    <section id="neopop" className="py-24 bg-black relative border-b border-cred-border">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-900/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-left space-y-4 mb-16 max-w-2xl">
          <span className="text-xs font-black tracking-widest text-cred-green uppercase bg-cred-green/10 border border-cred-green/20 px-3 py-1 rounded">
            DESIGN LANGUAGE
          </span>
          <h2 className="text-4xl md:text-5xl font-black font-outfit text-white tracking-tight leading-none">
            the neopop design philosophy.
          </h2>
          <p className="text-lg text-gray-400 font-inter font-light">
            stark contrasts, flat 3D vectors, heavy drop shadows, and high-fidelity transitions. we redefined modern fintech aesthetics.
          </p>
        </div>

        {/* Layout split: Playground on Left, Showcase Chest on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Left: Button Customizer Playground */}
          <div className="bg-[#0c0c0c] border border-cred-border rounded-3xl p-8 flex flex-col justify-between text-left">
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-cred-border pb-4">
                <Sliders className="text-cred-green" size={20} />
                <h3 className="text-lg font-bold font-outfit text-white uppercase tracking-wider">NeoPOP Button Lab</h3>
              </div>

              {/* Controls */}
              <div className="space-y-5">
                {/* 1. Theme Toggles */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Palette size={12} /> Button Theme
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <button 
                      onClick={() => setBtnTheme('green')}
                      className={`py-2 px-3 text-xs font-bold uppercase border transition-all ${btnTheme === 'green' ? 'bg-cred-green text-black border-cred-green' : 'bg-transparent text-gray-400 border-cred-border hover:border-gray-500'}`}
                    >
                      Neon Green
                    </button>
                    <button 
                      onClick={() => setBtnTheme('white')}
                      className={`py-2 px-3 text-xs font-bold uppercase border transition-all ${btnTheme === 'white' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-cred-border hover:border-gray-500'}`}
                    >
                      Clean White
                    </button>
                    <button 
                      onClick={() => setBtnTheme('dark')}
                      className={`py-2 px-3 text-xs font-bold uppercase border transition-all ${btnTheme === 'dark' ? 'bg-black text-white border-white/20' : 'bg-transparent text-gray-400 border-cred-border hover:border-gray-500'}`}
                    >
                      Dark Neon
                    </button>
                  </div>
                </div>

                {/* 2. Shadow Slider */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Layers size={12} /> Solid Shadow Offset: {shadowOffset}px
                  </label>
                  <input 
                    type="range" 
                    min="2" 
                    max="16" 
                    step="2"
                    value={shadowOffset} 
                    onChange={(e) => setShadowOffset(parseInt(e.target.value))}
                    className="w-full h-1 bg-cred-border rounded-lg appearance-none cursor-pointer accent-cred-green"
                  />
                </div>

                {/* 3. Border Thickness */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    Border Width: {borderWidth}px
                  </label>
                  <div className="flex gap-4">
                    {[1, 2, 3, 4].map((width) => (
                      <button 
                        key={width}
                        onClick={() => setBorderWidth(width)}
                        className={`flex-1 py-1.5 text-xs font-bold rounded border ${borderWidth === width ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-cred-border'}`}
                      >
                        {width}px
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Text Input */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    Button Text
                  </label>
                  <input 
                    type="text" 
                    value={textText} 
                    onChange={(e) => setTextText(e.target.value.toUpperCase())}
                    className="w-full bg-black border border-cred-border rounded-lg px-4 py-2.5 text-xs font-bold text-white tracking-widest focus:outline-none focus:border-cred-green"
                  />
                </div>
              </div>
            </div>

            {/* Render Output Area */}
            <div className="mt-12 bg-black border border-cred-border rounded-2xl p-10 flex flex-col items-center justify-center min-h-[160px] relative">
              <span className="absolute top-3 left-3 text-[8px] font-mono text-gray-500 uppercase tracking-widest">Interactive Result</span>
              
              <button 
                onClick={handlePlaygroundClick}
                style={getButtonStyles()}
                className="px-8 py-4 text-xs font-black tracking-widest uppercase transition-all duration-100 ease-in-out active:translate-x-[2px] active:translate-y-[2px]"
              >
                {textText}
              </button>

              <span className="text-[9px] text-gray-500 mt-6 font-semibold uppercase tracking-wider block">
                ↑ Click button to fire custom confetti
              </span>
            </div>
          </div>

          {/* Right: Mystery Chest Game */}
          <div className="bg-[#0c0c0c] border border-cred-border rounded-3xl p-8 flex flex-col justify-between text-left relative overflow-hidden">
            <div className="space-y-2">
              <span className="text-[9px] font-black text-yellow-500 tracking-widest uppercase bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded">
                EXCLUSIVE LOOT
              </span>
              <h3 className="text-2xl font-bold font-outfit text-white">claim your reward</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                as a creditworthy member, claim your daily mystery drop box. unlock premium coin codes.
              </p>
            </div>

            {/* Chest Interaction Arena */}
            <div className="my-8 flex flex-col items-center justify-center flex-grow py-6">
              <motion.div 
                animate={chestState === 'opening' ? {
                  scale: [1, 1.1, 0.95, 1.05, 1],
                  rotate: [0, -5, 5, -5, 0],
                } : {}}
                transition={{ duration: 0.8 }}
                onClick={handleChestClick}
                className={`w-40 h-40 bg-gradient-to-br from-[#1c1c1c] to-[#0a0a0a] border-4 border-double ${chestState === 'opened' ? 'border-cred-green' : 'border-yellow-500'} rounded-3xl shadow-2xl flex flex-col items-center justify-center cursor-pointer transition-all relative group select-none`}
              >
                {/* 3D solid Shadow */}
                <div className={`absolute -inset-1 border-2 border-dashed ${chestState === 'opened' ? 'border-cred-green/20' : 'border-yellow-500/20'} rounded-[28px] pointer-events-none`} />

                {chestState === 'closed' && (
                  <>
                    <span className="text-5xl mb-2 group-hover:scale-110 transition-transform duration-300">🎁</span>
                    <span className="text-[9px] font-black tracking-widest text-yellow-500 uppercase">TAP TO UNLOCK</span>
                  </>
                )}

                {chestState === 'opening' && (
                  <>
                    <RefreshCw className="animate-spin text-yellow-500 mb-2" size={32} />
                    <span className="text-[9px] font-black tracking-widest text-yellow-500 uppercase animate-pulse">REVEALING CARD...</span>
                  </>
                )}

                {chestState === 'opened' && (
                  <>
                    <span className="text-5xl mb-2 animate-bounce">👑</span>
                    <span className="text-[9px] font-black tracking-widest text-cred-green uppercase">9,999 COINS UNLOCKED</span>
                  </>
                )}
              </motion.div>

              {chestState === 'opened' && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 text-center space-y-3"
                >
                  <p className="text-sm font-semibold text-white">Congratulations! You earned <span className="text-cred-green text-neon-glow font-bold">9,999 CRED Coins</span>.</p>
                  <button 
                    onClick={resetChest}
                    className="neopop-btn-white px-5 py-2 text-[10px] font-extrabold tracking-widest uppercase"
                  >
                    Reset Chest
                  </button>
                </motion.div>
              )}
            </div>

            <div className="pt-4 border-t border-cred-border text-center">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                powered by neopop system v1.2
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
