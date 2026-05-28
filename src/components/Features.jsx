import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, Gift, Landmark, Coins, 
  Smartphone, ShieldAlert, Sparkles, CheckCircle2,
  QrCode, RefreshCw, Trophy, ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Features() {
  // 1. Bill Payment State
  const [billAmount, setBillAmount] = useState('250.00');
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // 2. Rewards Claimed State
  const [claimedReward, setClaimedReward] = useState(null);

  // 3. Credit Score Sim State
  const [simScore, setSimScore] = useState(720);

  // 4. Scratch Card State
  const [isScratched, setIsScratched] = useState(false);
  const [scratchReward, setScratchReward] = useState('10.00');

  // 5. Coins Earned Count
  const [coinsCount, setCoinsCount] = useState(15000);

  // Handlers
  const handleBillPaySubmit = (e) => {
    e.preventDefault();
    if (!billAmount || parseFloat(billAmount) <= 0) return;
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
      setCoinsCount(prev => prev + Math.floor(parseFloat(billAmount) * 10));
      confetti({
        particleCount: 50,
        spread: 40,
        origin: { y: 0.8 }
      });
    }, 1500);
  };

  const resetBillPayment = () => {
    setPaymentSuccess(false);
    setBillAmount('250.00');
  };

  const claimVoucher = (voucherName, cost) => {
    if (coinsCount < cost) {
      alert("Insufficient CRED Coins! Make a bill payment to earn more.");
      return;
    }
    setCoinsCount(prev => prev - cost);
    setClaimedReward(voucherName);
    confetti({
      particleCount: 80,
      spread: 60,
      colors: ['#00e676', '#ffffff', '#ff4081']
    });
  };

  const handleScratch = () => {
    if (isScratched) return;
    setIsScratched(true);
    // Random cashback between $5 and $50
    const randomCash = (Math.random() * 45 + 5).toFixed(2);
    setScratchReward(randomCash);
    confetti({
      particleCount: 40,
      spread: 30,
      origin: { x: 0.8, y: 0.8 }
    });
  };

  const getScoreRating = (score) => {
    if (score < 600) return { label: 'POOR', color: 'text-red-500' };
    if (score < 700) return { label: 'GOOD', color: 'text-yellow-500' };
    if (score < 800) return { label: 'VERY GOOD', color: 'text-blue-400' };
    return { label: 'EXCELLENT', color: 'text-cred-green text-neon-glow' };
  };

  const rewards = [
    { id: 'nike', name: 'Nike Premium Discount', code: 'CREDNIKE25', cost: 3000, color: 'from-[#111] to-[#222]', logo: '★' },
    { id: 'starbucks', name: 'Starbucks Complimentary Brew', code: 'CREDBREW', cost: 1500, color: 'from-[#006241]/20 to-[#006241]/5', logo: '☕' },
    { id: 'airbnb', name: '$50 Airbnb Voucher', code: 'CREDSTAY50', cost: 8000, color: 'from-[#FF5A5F]/20 to-[#FF5A5F]/5', logo: '✈' },
  ];

  return (
    <section id="features" className="py-24 bg-black relative">
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 text-left">
          <div className="space-y-4">
            <span className="text-xs font-black tracking-widest text-cred-blue uppercase bg-cred-blue/10 border border-cred-blue/20 px-3 py-1 rounded">
              CRED UTILITIES
            </span>
            <h2 className="text-4xl md:text-5xl font-black font-outfit text-white tracking-tight leading-none">
              one app. full control.
            </h2>
            <p className="text-lg text-gray-400 font-inter font-light max-w-xl">
              experience convenience at its peak. manage credit cards, pay bills, scan UPI QR codes, and redeem coins in seconds.
            </p>
          </div>
          
          {/* Coin Balance NeoPOP Pill */}
          <div className="mt-6 md:mt-0 flex items-center gap-3 bg-cred-card border border-cred-border px-5 py-3 rounded-xl shadow-neopop-green">
            <div className="p-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 rounded-lg animate-bounce">
              <Coins size={20} />
            </div>
            <div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Your Coins</span>
              <span className="text-xl font-black font-outfit text-white">{coinsCount.toLocaleString()} <span className="text-[10px] text-yellow-500">pts</span></span>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* CARD 1: Credit Card Bill Payment (Interactive) */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
            <div className="text-left space-y-4">
              <div className="w-12 h-12 bg-cred-green/10 border border-cred-green/20 text-cred-green rounded-xl flex items-center justify-center">
                <CreditCard size={24} />
              </div>
              <h3 className="text-2xl font-bold font-outfit text-white">card payments</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                pay credit card bills from any bank. get instant payment confirmation and direct settlements.
              </p>
            </div>

            {/* Interactive Payment Widget */}
            <div className="mt-8 bg-black border border-cred-border rounded-2xl p-5 text-left relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!paymentSuccess ? (
                  <motion.form 
                    key="pay-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleBillPaySubmit}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-center text-xs font-semibold text-gray-400">
                      <span>CHASE PLATINUM (•••• 8888)</span>
                      <span className="text-red-500">DUE IN 2 DAYS</span>
                    </div>

                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-500">$</span>
                      <input 
                        type="number" 
                        value={billAmount} 
                        onChange={(e) => setBillAmount(e.target.value)}
                        placeholder="Amount" 
                        disabled={isPaying}
                        className="w-full bg-cred-card border border-cred-border rounded-xl pl-8 pr-4 py-3 text-xl font-bold text-white focus:outline-none focus:border-cred-green"
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={isPaying}
                      className="neopop-btn-green w-full py-3.5 text-xs font-extrabold tracking-widest uppercase flex items-center justify-center gap-2"
                    >
                      {isPaying ? (
                        <>
                          <RefreshCw size={14} className="animate-spin" /> SETTLING BILL...
                        </>
                      ) : (
                        `Pay Now $${billAmount}`
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="pay-success"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="text-center py-4 space-y-4"
                  >
                    <div className="inline-flex p-3 bg-cred-green/10 border border-cred-green/20 text-cred-green rounded-full">
                      <CheckCircle2 size={32} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-white text-lg">Payment Settled!</h4>
                      <p className="text-xs text-gray-500 mt-1">Settled: ${parseFloat(billAmount).toFixed(2)}</p>
                      <p className="text-xs text-cred-green font-bold mt-1">+{Math.floor(parseFloat(billAmount) * 10)} CRED Coins added</p>
                    </div>
                    <button 
                      onClick={resetBillPayment}
                      className="neopop-btn-dark w-full py-2.5 text-[10px] font-extrabold tracking-widest uppercase"
                    >
                      Reset Payment Mock
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* CARD 2: Rewards Store (Interactive Claiming) */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
            <div className="text-left space-y-4">
              <div className="w-12 h-12 bg-cred-pink/10 border border-cred-pink/20 text-cred-pink rounded-xl flex items-center justify-center">
                <Gift size={24} />
              </div>
              <h3 className="text-2xl font-bold font-outfit text-white">exclusive rewards</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                spend CRED coins to claim reward vouchers, products, and travel perks from premium brands.
              </p>
            </div>

            {/* Interactive Reward Vouchers */}
            <div className="mt-8 space-y-3">
              {rewards.map((reward) => (
                <div 
                  key={reward.id}
                  className={`bg-gradient-to-r ${reward.color} border border-cred-border rounded-2xl p-4 flex items-center justify-between text-left`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-black border border-cred-border flex items-center justify-center text-lg shadow-inner">
                      {reward.logo}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">{reward.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">{reward.cost.toLocaleString()} coins required</p>
                    </div>
                  </div>

                  <div>
                    {claimedReward === reward.name ? (
                      <div className="bg-cred-green/10 border border-cred-green/20 text-cred-green font-mono text-[10px] font-bold px-2.5 py-1.5 rounded">
                        CODE: {reward.code}
                      </div>
                    ) : (
                      <button 
                        onClick={() => claimVoucher(reward.name, reward.cost)}
                        className="neopop-btn-white px-3 py-1.5 text-[9px] font-extrabold tracking-wider uppercase"
                      >
                        Claim
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CARD 3: Credit Score Simulation */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
            <div className="text-left space-y-4">
              <div className="w-12 h-12 bg-cred-blue/10 border border-cred-blue/20 text-cred-blue rounded-xl flex items-center justify-center">
                <Landmark size={24} />
              </div>
              <h3 className="text-2xl font-bold font-outfit text-white">score analyzer</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                track your credit score dynamically. analyze negative factors, monitor payments, and keep score optimal.
              </p>
            </div>

            {/* Interactive Score Slider */}
            <div className="mt-8 bg-black border border-cred-border rounded-2xl p-5 space-y-5 text-left">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Simulated Score</span>
                <span className={`text-sm font-black font-outfit ${getScoreRating(simScore).color}`}>
                  {getScoreRating(simScore).label}
                </span>
              </div>

              <div className="text-center py-2">
                <span className={`text-5xl font-black font-outfit ${getScoreRating(simScore).color} transition-all duration-150`}>
                  {simScore}
                </span>
                <span className="text-xs text-gray-500 block mt-1">out of 900</span>
              </div>

              <div className="space-y-1">
                <input 
                  type="range" 
                  min="500" 
                  max="900" 
                  value={simScore} 
                  onChange={(e) => setSimScore(parseInt(e.target.value))}
                  className="w-full h-1 bg-cred-border rounded-lg appearance-none cursor-pointer accent-cred-green"
                />
                <div className="flex justify-between text-[9px] text-gray-500 font-semibold font-mono">
                  <span>500 (POOR)</span>
                  <span>750 (EXCELLENT)</span>
                  <span>900</span>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 4: UPI Scan & Pay Simulation */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
            <div className="text-left space-y-4">
              <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center">
                <Smartphone size={24} />
              </div>
              <h3 className="text-2xl font-bold font-outfit text-white">seamless upi</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                scan and pay using your bank account directly. secure, fast, and packed with coin rewards on every scan.
              </p>
            </div>

            {/* UPI Simulator */}
            <div className="mt-8 bg-black border border-cred-border rounded-2xl p-5 flex items-center justify-center relative overflow-hidden h-[180px]">
              <div className="absolute inset-0 bg-transparent flex flex-col items-center justify-center space-y-3">
                <div className="relative p-4 border border-purple-500/30 rounded-xl bg-purple-500/5">
                  <QrCode size={48} className="text-purple-400 opacity-80" />
                  {/* Laser scan effect */}
                  <div className="absolute left-0 right-0 h-0.5 bg-purple-400 top-1/2 animate-bounce shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                </div>
                <div className="text-center">
                  <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-widest block">CRED UPI</span>
                  <span className="text-[11px] text-white font-semibold flex items-center gap-1.5 mt-0.5">
                    <Sparkles size={11} className="text-purple-400 animate-spin" /> Scan QR to Pay & Earn
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 5: Cashback Scratch Card */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
            <div className="text-left space-y-4">
              <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 rounded-xl flex items-center justify-center">
                <Trophy size={24} />
              </div>
              <h3 className="text-2xl font-bold font-outfit text-white">instant cashback</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                win guaranteed cashback on major bill payments. cashback gets credited back directly into your card.
              </p>
            </div>

            {/* Interactive Scratch Card */}
            <div className="mt-8 bg-black border border-cred-border rounded-2xl p-5 text-center relative overflow-hidden h-[180px] flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                {!isScratched ? (
                  <motion.div 
                    key="scratch-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleScratch}
                    className="absolute inset-2 bg-gradient-to-br from-yellow-500 via-amber-600 to-yellow-700 rounded-xl flex flex-col items-center justify-center cursor-pointer shadow-lg hover:brightness-105 border border-white/20"
                  >
                    <Coins size={36} className="text-white drop-shadow-md mb-2" />
                    <span className="text-[10px] font-black text-white tracking-widest uppercase drop-shadow">Tap to Scratch</span>
                    <span className="text-[8px] font-bold text-yellow-100 tracking-wider uppercase mt-0.5">Win Guaranteed Cash</span>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="scratch-revealed"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-3"
                  >
                    <span className="text-[10px] font-black text-gray-500 tracking-widest uppercase block">CASHBACK CLAIMED</span>
                    <div className="text-4xl font-black text-cred-green font-outfit text-neon-glow leading-none">
                      ${scratchReward}
                    </div>
                    <span className="text-[10px] text-gray-400 block">credited to your primary bank</span>
                    <button 
                      onClick={() => setIsScratched(false)}
                      className="neopop-btn-dark px-4 py-1.5 text-[9px] font-extrabold tracking-widest uppercase mt-2"
                    >
                      Scratch Again
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* CARD 6: Protection & Safety */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-cred-border rounded-3xl p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300">
            <div className="text-left space-y-4">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl flex items-center justify-center">
                <ShieldAlert size={24} />
              </div>
              <h3 className="text-2xl font-bold font-outfit text-white">credit protection</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                get real-time notifications on hidden fees, interest rate hikes, and billing discrepancies.
              </p>
            </div>

            {/* Protection Widget */}
            <div className="mt-8 bg-black border border-cred-border rounded-2xl p-5 text-left space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">PROTECTION ENGINE</span>
                <span className="text-[9px] text-cred-green bg-cred-green/10 border border-cred-green/20 px-2 py-0.5 rounded font-black tracking-wider uppercase">ACTIVE</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center border-b border-cred-border/50 pb-2">
                  <span className="text-xs text-white">Late Fee Protection</span>
                  <span className="text-[10px] text-gray-400">AUTOMATIC</span>
                </div>
                <div className="flex justify-between items-center border-b border-cred-border/50 pb-2">
                  <span className="text-xs text-white">Hidden Charge Alerts</span>
                  <span className="text-[10px] text-gray-400">INSTANT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-white">Overlimit Shield</span>
                  <span className="text-[10px] text-gray-400">MAX_GUARD</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
