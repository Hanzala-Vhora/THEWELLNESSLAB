'use client'
import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Zap, 
  ShieldCheck, 
  Truck, 
  Globe, 
  Activity, 
  Sun, 
  Sparkles,
  Microscope,
  Fingerprint,
  ChevronRight,
  Play
} from 'lucide-react';

/* THEWELLNESSLAB.AE - V6 "THE INFINITE CLINIC"
   Design Philosophy: "Unboxed Luxury"
   
   Major Upgrades:
   1. Full-Bleed "Infinity" Hero (No Container Constraints)
   2. Multi-Layer "Bokeh" Particle System (Depth of Field)
   3. "Glass-Stack" UI Architecture
   4. Ultra-Fluid Responsive Scaling
*/

const TheWellnessLab = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHeroProduct, setActiveHeroProduct] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Trigger animations on load
  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroProducts = [
    {
      id: 0,
      name: "RLT 9000 Wall",
      tagline: "Systemic Recovery",
      desc: "The world's most powerful home photobiomodulation system.",
      stats: { val: "9000w", label: "Medical Output" },
      color: "bg-red-600"
    },
    {
      id: 1,
      name: "Prestige Mask",
      tagline: "Collagen Engine",
      desc: "Clinical-grade dual-wave therapy for deep tissue regeneration.",
      stats: { val: "660nm", label: "Pure Wavelength" },
      color: "bg-rose-500"
    },
    {
      id: 2,
      name: "Neuro-Cap System",
      tagline: "Follicle Stimulation",
      desc: " FDA-cleared laser matrix for accelerated hair density.",
      stats: { val: "280", label: "Laser Diodes" },
      color: "bg-red-500"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#0A0A0A] font-sans selection:bg-red-900 selection:text-white overflow-x-hidden">
      
      {/* 1. IMMERSIVE HERO SECTION (UNBOXED) */}
      <header className="relative w-full min-h-[100dvh] flex flex-col justify-center overflow-hidden">
        
        {/* A. THE "CONSTELLATION" ENGINE (Depth of Field Layers) */}
        <div className="absolute inset-0 pointer-events-none z-0">
           {/* Layer 1: Ambient Auras (Background) */}
           <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-red-50/80 rounded-full blur-[150px] animate-pulse-slow"></div>
           <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-slate-50/80 rounded-full blur-[150px]"></div>

           {/* Layer 2: Macro Bokeh (Large, Soft, Drifting) */}
           <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-red-500/5 rounded-full blur-[40px] animate-float"></div>
           <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-red-600/5 rounded-full blur-[50px] animate-float-delayed"></div>

           {/* Layer 3: Micro Diodes (Sharp, Responsive Stars) */}
           <div className="absolute inset-0">
             {[...Array(25)].map((_, i) => (
               <div 
                 key={`star-${i}`}
                 className="absolute rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.4)] animate-float"
                 style={{
                   width: Math.random() > 0.5 ? '4px' : '2px',
                   height: Math.random() > 0.5 ? '4px' : '2px',
                   top: `${Math.random() * 100}%`,
                   left: `${Math.random() * 100}%`,
                   opacity: Math.random() * 0.4 + 0.2,
                   animationDuration: `${Math.random() * 20 + 20}s`,
                   animationDelay: `${Math.random() * -10}s`
                 }}
               />
             ))}
           </div>
        </div>

        {/* B. ULTRA-PREMIUM NAVIGATION (Floating Glass) */}
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-black/5 py-4' : 'bg-transparent py-8'}`}>
          <div className="w-full max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-9 h-9 bg-[#0A0A0A] text-white flex items-center justify-center rounded-sm shadow-xl transition-transform duration-500 group-hover:scale-110">
                 <Microscope className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight leading-none">THE<span className="text-red-700">WELLNESS</span>LAB</span>
                <span className="text-[8px] tracking-[0.3em] text-slate-400 uppercase mt-0.5">.AE</span>
              </div>
            </div>

            {/* Centered Menu for Balance */}
            <div className="hidden lg:flex items-center gap-12 text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">
              {['Benefits', 'Prestige Series', 'Science', 'Concierge'].map((item) => (
                <a key={item} href="#" className="hover:text-red-700 transition-colors relative group">
                  {item}
                  <span className="absolute -bottom-2 left-1/2 w-0 h-[2px] bg-red-700 -translate-x-1/2 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-6">
               <button className="hidden md:flex text-[10px] font-bold tracking-widest hover:text-red-700 transition-colors">AE / EN</button>
               <button className="bg-[#0A0A0A] text-white px-6 py-2.5 text-[9px] font-bold tracking-[0.2em] hover:bg-red-700 transition-all shadow-lg hover:shadow-red-700/20 rounded-sm">
                 CART (0)
               </button>
               <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                 <Menu className="w-6 h-6" />
               </button>
            </div>
          </div>
        </nav>

        {/* C. HERO CONTENT (Full Width Split) */}
        <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 h-full items-center pt-20">
          
          {/* Left: The Narrative */}
          <div className={`space-y-10 transition-all duration-1000 transform ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            
            {/* Trust Ticker */}
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-red-700"></div>
              <span className="text-[10px] font-bold tracking-[0.25em] text-red-700 uppercase">
                Clinical Grade Photobiomodulation
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl xl:text-9xl font-medium tracking-tighter text-[#0A0A0A] leading-[0.9]">
              Light as <br/>
              <span className="font-serif italic text-red-700">Medicine.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 max-w-xl font-light leading-relaxed border-l-2 border-slate-100 pl-6">
              TheWellnessLab engineers the world's most powerful red light therapy devices. <strong className="text-slate-900 font-medium">Zero flicker. 100% irradiance.</strong> Designed for the UAE's elite performance standards.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="h-14 px-8 bg-[#0A0A0A] text-white text-[10px] font-bold tracking-[0.2em] hover:bg-red-700 transition-all shadow-2xl flex items-center justify-center gap-4 rounded-sm group">
                CONFIGURE SYSTEM 
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="h-14 px-8 border border-slate-200 text-[#0A0A0A] text-[10px] font-bold tracking-[0.2em] hover:bg-slate-50 transition-all flex items-center justify-center gap-3 rounded-sm">
                <Play className="w-3 h-3 fill-current" /> WATCH FILM
              </button>
            </div>

            {/* Interactive Product Dock */}
            <div className="pt-12">
               <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-4">Select Prestige Model</p>
               <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                 {heroProducts.map((p, idx) => (
                   <button 
                     key={idx}
                     onClick={() => setActiveHeroProduct(idx)}
                     className={`relative flex-none w-48 p-4 border rounded-sm text-left transition-all duration-500 group overflow-hidden ${activeHeroProduct === idx ? 'border-red-700 bg-white shadow-xl scale-105' : 'border-slate-100 bg-white/50 hover:border-slate-300'}`}
                   >
                     {activeHeroProduct === idx && <div className="absolute top-0 left-0 w-full h-1 bg-red-700"></div>}
                     <div className="flex justify-between items-start mb-2">
                       <span className={`text-[9px] font-bold uppercase tracking-widest ${activeHeroProduct === idx ? 'text-red-700' : 'text-slate-400'}`}>0{idx + 1}</span>
                       <Activity className={`w-3 h-3 ${activeHeroProduct === idx ? 'text-red-700' : 'text-slate-300'}`} />
                     </div>
                     <h4 className="font-bold text-sm text-[#0A0A0A] mb-1">{p.name}</h4>
                     <p className="text-[10px] text-slate-500 leading-tight">{p.tagline}</p>
                   </button>
                 ))}
               </div>
            </div>
          </div>

          {/* Right: The 3D Visualizer (Floating) */}
          <div className="relative h-[600px] lg:h-[800px] flex items-center justify-center perspective-1000">
             
             {/* The Aura Behind Product */}
             <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[80px] transition-colors duration-700 opacity-40 ${heroProducts[activeHeroProduct].color}`}></div>

             {/* DYNAMIC CSS RENDERER */}
             <div className={`relative transition-all duration-700 transform ${isLoaded ? 'opacity-100 scale-100 rotate-y-0' : 'opacity-0 scale-90 rotate-y-12'}`}>
                
                {/* 1. PANEL RENDER */}
                {activeHeroProduct === 0 && (
                  <div className="relative w-[340px] h-[600px] bg-[#111] rounded-[4px] border border-[#333] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] flex flex-col p-8 group">
                    {/* Gloss */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none z-20"></div>
                    
                    {/* LED Matrix */}
                    <div className="w-full h-full grid grid-cols-4 gap-2">
                      {[...Array(48)].map((_, i) => (
                        <div key={i} className="relative rounded-full bg-[#300] ring-1 ring-black/50 overflow-hidden">
                           <div className="absolute inset-[15%] bg-red-600 rounded-full opacity-80 shadow-[0_0_15px_rgba(220,38,38,0.8)] animate-pulse-slow" style={{animationDelay: `${i * 0.02}s`}}></div>
                           {/* Lens Glint */}
                           <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-white/40 rounded-full blur-[0.5px]"></div>
                        </div>
                      ))}
                    </div>
                    {/* Status Light */}
                    <div className="absolute bottom-6 right-6 w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_5px_lime]"></div>
                  </div>
                )}

                {/* 2. MASK RENDER */}
                {activeHeroProduct === 1 && (
                  <div className="relative w-[320px] h-[420px] bg-[#FDFDFD] rounded-[45%] border border-slate-100 shadow-[0_30px_60px_-15px_rgba(220,38,38,0.15)] flex items-center justify-center overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
                     <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F0F0F0]"></div>
                     {/* Eye Slits */}
                     <div className="absolute top-[35%] w-full flex justify-center gap-12 z-10">
                        <div className="w-16 h-8 bg-[#E5E5E5] rounded-full shadow-inner opacity-80"></div>
                        <div className="w-16 h-8 bg-[#E5E5E5] rounded-full shadow-inner opacity-80"></div>
                     </div>
                     {/* Internal Glow */}
                     <div className="absolute inset-0 pt-20 px-8 grid grid-cols-6 gap-6 opacity-30">
                        {[...Array(36)].map((_, i) => (
                          <div key={i} className="w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.8)] animate-pulse"></div>
                        ))}
                     </div>
                  </div>
                )}

                {/* 3. CAP RENDER */}
                {activeHeroProduct === 2 && (
                   <div className="relative w-[360px] h-[320px] bg-[#0A0A0A] rounded-t-[10rem] rounded-b-[1rem] shadow-2xl border-b-[8px] border-[#222] flex items-center justify-center overflow-hidden group">
                      {/* Laser Grid */}
                      <div className="absolute inset-0 p-10 pt-16 grid grid-cols-8 gap-4">
                         {[...Array(32)].map((_, i) => (
                           <div key={i} className="w-1.5 h-1.5 bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,1)] animate-pulse" style={{animationDelay: `${Math.random()}s`}}></div>
                         ))}
                      </div>
                      <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-black to-transparent z-10"></div>
                   </div>
                )}

                {/* Floating Spec Card (Glassmorphism) */}
                <div className="absolute -bottom-12 -left-12 bg-white/70 backdrop-blur-xl border border-white p-6 shadow-2xl rounded-sm max-w-[240px] z-30 animate-float">
                   <div className="flex items-center gap-3 mb-3">
                     <div className={`w-2 h-2 rounded-full ${activeHeroProduct === 0 ? 'bg-red-600' : activeHeroProduct === 1 ? 'bg-rose-500' : 'bg-red-500'} animate-pulse`}></div>
                     <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Live Telemetry</span>
                   </div>
                   <div className="text-sm font-medium text-slate-900 leading-relaxed mb-4">
                     {heroProducts[activeHeroProduct].desc}
                   </div>
                   <div className="flex justify-between items-center pt-3 border-t border-black/5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{heroProducts[activeHeroProduct].stats.label}</span>
                      <span className="text-sm font-bold text-[#0A0A0A]">{heroProducts[activeHeroProduct].stats.val}</span>
                   </div>
                </div>

             </div>
          </div>
        </div>
        
        {/* Seamless Fade Mask */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#FDFDFD] to-transparent z-10 pointer-events-none"></div>
      </header>

      {/* 2. TRUST INDICATORS (Clean Strip) */}
      <section className="py-12 border-b border-slate-100 bg-[#FDFDFD] relative z-20">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 hover:opacity-100 transition-opacity duration-500">
           {['FDA Class II Cleared', 'Zero EMF Verified', '50,000+ Hours Lifespan', '3-Year Premium Warranty'].map((text, i) => (
             <div key={i} className="flex items-center gap-3">
               <ShieldCheck className="w-4 h-4 text-slate-400" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{text}</span>
             </div>
           ))}
        </div>
      </section>

      {/* 3. WELLNESS SCIENCE (The Why) */}
      <section className="py-32 bg-[#FDFDFD]">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Scientific Narrative */}
            <div className="lg:col-span-5 space-y-8">
              <h2 className="text-[10px] font-bold text-red-700 tracking-[0.3em] uppercase">The Science</h2>
              <h3 className="text-5xl md:text-6xl font-medium tracking-tight text-[#0A0A0A]">
                Biological <br/>
                <span className="text-slate-300">Optimization.</span>
              </h3>
              <p className="text-slate-500 leading-relaxed font-light text-lg">
                Your mitochondria are the engines of life. As we age, their efficiency drops. Our devices deliver a concentrated photon stream that restores cellular energy (ATP) production to youthful levels.
              </p>
              
              <div className="space-y-6 pt-8">
                 {[
                   { title: "Collagen Synthesis", val: "+40%" },
                   { title: "Muscle Recovery", val: "3x Faster" },
                   { title: "Sleep Quality", val: "Deep REM" }
                 ].map((stat, i) => (
                   <div key={i} className="flex items-center justify-between border-b border-slate-100 pb-4 group cursor-pointer hover:border-red-200 transition-colors">
                      <span className="text-sm font-bold text-slate-900">{stat.title}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-mono text-red-700">{stat.val}</span>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                      </div>
                   </div>
                 ))}
              </div>
            </div>

            {/* Visual Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-[#FAFAFA] rounded-sm p-12 flex flex-col justify-between h-[400px] group hover:shadow-2xl hover:shadow-red-900/5 transition-all duration-500">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-red-700 group-hover:scale-110 transition-transform">
                     <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-medium mb-2">Skin Rejuvenation</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">Reduces fine lines, clears acne bacteria, and evens skin tone through boosted collagen production.</p>
                  </div>
               </div>
               
               <div className="bg-[#FAFAFA] rounded-sm p-12 flex flex-col justify-between h-[400px] mt-0 md:mt-24 group hover:shadow-2xl hover:shadow-red-900/5 transition-all duration-500">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-red-700 group-hover:scale-110 transition-transform">
                     <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-medium mb-2">Athletic Recovery</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">Penetrates deep into muscle tissue to flush out lactic acid and reduce inflammation post-exertion.</p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. THE COLLECTION (Ultra-Luxe Dark Mode Switch) */}
      <section className="py-32 bg-[#050505] text-white relative overflow-hidden">
        {/* Ambient Red Glow for Dark Mode */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] bg-red-900/20 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24">
             <div>
               <h2 className="text-[10px] font-bold text-red-600 tracking-[0.4em] uppercase mb-6">The Prestige Collection</h2>
               <h3 className="text-5xl md:text-6xl font-medium tracking-tight">Tools for the <br/> Elite.</h3>
             </div>
             <button className="text-[10px] font-bold tracking-[0.2em] border-b border-white/20 pb-2 hover:text-red-600 hover:border-red-600 transition-colors mt-8 md:mt-0">
               VIEW COMPARISON TABLE
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                name: "RLT 9000 Wall",
                price: "AED 18,500",
                desc: "The ultimate full-body recovery station.",
                tag: "Flagship"
              },
              {
                name: "Prestige Mask",
                price: "AED 4,250",
                desc: "Dermatologist-grade facial rejuvenation.",
                tag: "Best Seller"
              },
              {
                name: "Neuro-Cap",
                price: "AED 6,850",
                desc: "Advanced hair regrowth system.",
                tag: "New Arrival"
              }
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-[#111] border border-white/10 rounded-sm relative overflow-hidden mb-8 transition-all duration-500 hover:border-red-900/50">
                   {/* Tag */}
                   <div className="absolute top-0 left-0 bg-white text-black text-[9px] font-bold tracking-[0.2em] uppercase py-2 px-4 z-20">
                     {item.tag}
                   </div>
                   
                   {/* Product Placeholder (Abstract) */}
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-[60%] h-[70%] bg-gradient-to-b from-[#222] to-[#0A0A0A] rounded-xl border border-white/5 group-hover:scale-105 transition-transform duration-700 shadow-2xl flex items-center justify-center`}>
                         <div className="w-2 h-2 bg-red-600 rounded-full shadow-[0_0_20px_red] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>
                   </div>

                   {/* Hover Action */}
                   <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                     <button className="w-full py-4 bg-red-700 text-white text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-red-600 transition-colors">
                       Configure
                     </button>
                   </div>
                </div>
                
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-medium">{item.name}</h4>
                  <span className="text-lg font-bold">{item.price}</span>
                </div>
                <p className="text-sm text-slate-500 font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOOTER (Concierge Style) */}
      <footer className="bg-[#FDFDFD] pt-32 pb-12">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-100 pb-20">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <Microscope className="w-6 h-6 text-[#0A0A0A]" />
                  <span className="text-lg font-bold tracking-tight">THE<span className="text-red-700">WELLNESS</span>LAB</span>
                </div>
                <p className="text-slate-500 max-w-sm font-light">
                  Bridging the gap between clinical dermatology and home wellness. 
                  Engineered for the UAE's elite performance community.
                </p>
              </div>
              
              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#0A0A0A] mb-6">Support</h5>
                <ul className="space-y-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <li className="hover:text-red-700 cursor-pointer">Concierge</li>
                  <li className="hover:text-red-700 cursor-pointer">Warranty</li>
                  <li className="hover:text-red-700 cursor-pointer">Clinical Data</li>
                </ul>
              </div>

              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#0A0A0A] mb-6">Legal</h5>
                <ul className="space-y-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <li className="hover:text-red-700 cursor-pointer">Privacy</li>
                  <li className="hover:text-red-700 cursor-pointer">Terms</li>
                  <li className="hover:text-red-700 cursor-pointer">Shipping</li>
                </ul>
              </div>
           </div>
           
           <div className="pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <p>© 2026 TheWellnessLab. Dubai Design District.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                 <span className="cursor-pointer hover:text-red-700">Instagram</span>
                 <span className="cursor-pointer hover:text-red-700">WhatsApp</span>
              </div>
           </div>
        </div>
      </footer>

    </div>
  );
};

export default TheWellnessLab;