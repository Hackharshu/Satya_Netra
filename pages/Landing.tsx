import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ChevronRight, Lock, Globe, Cpu, Eye, ScanLine, Fingerprint, Activity, MapPin } from 'lucide-react';
import { Button } from '../components/Widgets';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState<'BOOT' | 'AUTH' | 'GRANTED' | 'READY'>('BOOT');
  const [bootLog, setBootLog] = useState<string[]>([]);
  const [authProgress, setAuthProgress] = useState(0);

  // STAGE 1: SYSTEM BOOT LOGS
  useEffect(() => {
    if (stage !== 'BOOT') return;

    const logs = [
      "KERNEL_INIT: Loading SATYA-NETRA Core...",
      "MOUNT: /dev/nvme0n1 [READ_ONLY] mounted.",
      "NET: Uplink Established (Secure Tunnel)",
      "MODULE: Loading DeepFake_Detection_v2.4.0...",
      "MODULE: Loading Audio_Spectrum_Analyzer...",
      "CRYPTO: Verifying SHA-256 Signatures...",
      "STATUS: All Systems Nominal."
    ];

    let delay = 0;
    logs.forEach((log, index) => {
      delay += Math.random() * 300 + 100;
      setTimeout(() => {
        setBootLog(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setTimeout(() => setStage('AUTH'), 800);
        }
      }, delay);
    });
  }, [stage]);

  // STAGE 2: BIOMETRIC AUTH SIMULATION
  useEffect(() => {
    if (stage !== 'AUTH') return;

    const interval = setInterval(() => {
      setAuthProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setStage('GRANTED');
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [stage]);

  // STAGE 3: ACCESS GRANTED DELAY
  useEffect(() => {
    if (stage === 'GRANTED') {
      const timer = setTimeout(() => {
        setStage('READY');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  // --- RENDER HELPERS ---

  if (stage === 'BOOT') {
    return (
      <div className="h-screen w-screen bg-black font-mono p-10 flex flex-col justify-end pb-20 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(20,20,20,1)0%,rgba(0,0,0,1)100%)]"></div>
        <div className="z-10 space-y-1">
           {bootLog.map((line, i) => (
             <div key={i} className="text-cyan text-xs md:text-sm tracking-wider animate-in fade-in slide-in-from-left-2 duration-100">
               <span className="opacity-50 mr-2">[{new Date().toLocaleTimeString()}]</span>
               {line}
             </div>
           ))}
           <div className="h-4 w-3 bg-cyan animate-pulse inline-block align-middle ml-1"></div>
        </div>
      </div>
    );
  }

  if (stage === 'AUTH') {
    return (
      <div className="h-screen w-screen bg-black font-mono flex items-center justify-center relative overflow-hidden">
        {/* Scanning Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <div className="relative z-10 text-center">
           <div className="w-64 h-64 border-2 border-cyan/30 rounded-full flex items-center justify-center relative mx-auto mb-8 animate-spin-slow">
              <div className="absolute inset-0 border-t-2 border-cyan rounded-full animate-spin"></div>
              <Fingerprint size={64} className="text-cyan animate-pulse" />
              {/* Scanning Laser */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/20 to-transparent h-1/2 w-full animate-scan-vertical"></div>
           </div>
           
           <h2 className="text-2xl text-white font-bold tracking-[0.2em] mb-2 animate-pulse">BIOMETRIC VERIFICATION</h2>
           <p className="text-cyan/70 text-sm tracking-widest mb-6">SCANNING RETINA PATTERN...</p>
           
           <div className="w-64 h-2 bg-gray-900 rounded-full mx-auto border border-cyan/30 overflow-hidden">
              <div className="h-full bg-cyan" style={{ width: `${authProgress}%` }}></div>
           </div>
           <div className="mt-2 text-xs text-cyan font-bold">{authProgress}% COMPLETE</div>
        </div>
      </div>
    );
  }

  if (stage === 'GRANTED') {
    return (
      <div className="h-screen w-screen bg-black font-mono flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-cyan/10 animate-pulse"></div>
        <div className="text-center transform scale-150 transition-all duration-500">
           <div className="border-4 border-cyan p-4 inline-block mb-4">
              <Shield size={64} className="text-cyan" fill="currentColor" />
           </div>
           <h1 className="text-4xl md:text-6xl font-black text-cyan tracking-widest text-glow">ACCESS GRANTED</h1>
           <p className="text-white mt-4 tracking-[0.5em] uppercase">Welcome, Commander</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-black flex flex-col items-center justify-center relative overflow-hidden font-mono selection:bg-cyan selection:text-black">
      
      {/* --- BACKGROUND LAYERS --- */}
      
      {/* 3D Perspective Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)_scale(2)] origin-top"></div>
      </div>

      {/* Floating Particles/Data */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-[10%] left-[5%] text-[10px] text-cyan/30 flex flex-col gap-1 hidden md:flex">
            <span>LAT: 34.0522 N</span>
            <span>LNG: 118.2437 W</span>
            <span>SAT_UPLINK: ACTIVE</span>
         </div>
         <div className="absolute bottom-[10%] right-[5%] text-[10px] text-cyan/30 text-right flex flex-col gap-1 hidden md:flex">
            <span>ENC: AES-256-GCM</span>
            <span>NODE: TOKYO-03</span>
            <span>PING: 12ms</span>
         </div>
      </div>

      {/* --- MAIN CONTENT UI --- */}
      <div className="z-10 w-full max-w-5xl px-4 flex flex-col items-center relative">
        
        {/* Tactical Corners */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan/50 -translate-x-full -translate-y-full hidden md:block"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan/50 translate-x-full -translate-y-full hidden md:block"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan/50 -translate-x-full translate-y-full hidden md:block"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan/50 translate-x-full translate-y-full hidden md:block"></div>

        {/* Hero Section */}
        <div className="mb-12 relative group">
           {/* Animated Rings */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-cyan/20 rounded-full animate-spin-slow"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] border border-dashed border-cyan/30 rounded-full animate-spin-reverse"></div>
           
           <div className="relative z-10 flex flex-col items-center">
             <div className="mb-6 p-6 bg-black/80 border border-cyan/50 backdrop-blur-md rounded-full shadow-[0_0_50px_rgba(57,255,20,0.3)] relative">
                <Shield className="w-24 h-24 text-cyan drop-shadow-[0_0_10px_rgba(57,255,20,0.8)]" />
                <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
             </div>
             
             <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-2 relative">
               <span className="text-glow z-10 relative">SATYA-NETRA</span>
               <span className="absolute top-0 left-0 text-cyan/50 blur-[2px] animate-pulse">SATYA-NETRA</span>
             </h1>
             
             <div className="flex items-center gap-4 text-cyan/70 text-sm tracking-[0.4em] uppercase font-bold bg-black/50 px-4 py-1 border-x border-cyan/20">
                <span className="animate-pulse">TruthGuard AI</span>
                <span className="w-1.5 h-1.5 bg-cyan rounded-full"></span>
                <span>System V2.4</span>
             </div>
           </div>
        </div>

        {/* Dashboard Entry Card */}
        <div className="w-full max-w-lg bg-black/90 border border-cyan/30 backdrop-blur-xl p-8 rounded-sm shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden group hover:border-cyan/60 transition-all duration-500">
          
          {/* Scanning Bar Overlay */}
          <div className="absolute top-0 left-0 w-full h-1 bg-cyan/50 shadow-[0_0_15px_#39FF14] animate-scan-vertical pointer-events-none opacity-50"></div>
          
          <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
             <div className="flex items-center gap-2 text-cyan text-xs tracking-widest uppercase">
                <Lock size={12} />
                Secure Terminal
             </div>
             <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce delay-100"></div>
                <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce delay-200"></div>
             </div>
          </div>

          <div className="space-y-4 mb-8">
             <div className="flex justify-between text-xs text-gray-400 border-b border-white/5 pb-2">
               <span>OPERATOR:</span>
               <span className="text-white font-bold">COMMANDER_01</span>
             </div>
             <div className="flex justify-between text-xs text-gray-400 border-b border-white/5 pb-2">
               <span>CLEARANCE:</span>
               <span className="text-cyan font-bold">LEVEL 5 (ALPHA)</span>
             </div>
             <div className="flex justify-between text-xs text-gray-400 border-b border-white/5 pb-2">
               <span>MISSION:</span>
               <span className="text-white">DEEPFAKE INTERCEPTION</span>
             </div>
          </div>

          <Button 
            onClick={() => navigate('/dashboard')} 
            className="w-full h-14 text-base bg-cyan text-black hover:bg-white hover:text-black font-black tracking-[0.2em] shadow-[0_0_20px_rgba(57,255,20,0.4)] group-hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] transition-all border-0 clip-path-polygon"
          >
            <span className="flex items-center justify-center gap-3">
               INITIALIZE_SESSION <ChevronRight size={18} className="animate-pulse" />
            </span>
          </Button>

          <div className="mt-4 text-[9px] text-center text-gray-600 uppercase tracking-wider">
             By accessing this system, you agree to the Mil-Spec Protocol 882-E.
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="absolute bottom-6 w-full text-center">
         <div className="text-[10px] text-cyan/40 uppercase tracking-[0.5em] animate-pulse">
            Restricted Access // Eyes Only
         </div>
      </div>
    </div>
  );
};