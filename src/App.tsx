import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Box, 
  Crown, 
  ArrowRight, 
  Film, 
  Layers, 
  Zap, 
  Palette, 
  Type, 
  Cpu, 
  Smartphone,
  ChevronLeft,
  Download,
  Star,
  Search,
  ArrowUpDown
} from "lucide-react";

// --- Types & Constants ---

enum View {
  HOME = "home",
  TRANSITIONS = "transitions",
  MAIN_LAYERS = "main_layers",
  IMPACT_FRAMES = "impact_frames",
  COLOR_CORRECTION = "color_correction",
  TEXT_ANIMATION = "text_animation",
  GLITCH = "glitch"
}

interface Pack {
  id: string;
  name: string;
  price: string;
  rating: number;
  downloads: string;
  image: string;
}

const TRANSITION_PACKS: Pack[] = [
  { id: "p1", name: "Ultra Smooth Zoom Pack", price: "$4.99", rating: 4.9, downloads: "1.2k", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80" },
  { id: "p2", name: "Cinematic Glitch Vol. 1", price: "$6.50", rating: 4.8, downloads: "850", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" },
  { id: "p3", name: "Dynamic Shake Essentials", price: "$3.99", rating: 5.0, downloads: "2.1k", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&q=80" },
  { id: "p4", name: "Warp & Distort Pro", price: "$5.25", rating: 4.7, downloads: "600", image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?w=400&q=80" },
  { id: "p5", name: "Modern Slide Transitions", price: "$3.25", rating: 4.8, downloads: "1.5k", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&q=80" },
  { id: "p6", name: "Flash & Flare Transitions", price: "$5.99", rating: 4.9, downloads: "940", image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80" },
];

const MAIN_LAYER_PACKS: Pack[] = [
  { id: "m1", name: "Glow & Bloom Master", price: "$3.99", rating: 4.9, downloads: "1.5k", image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80" },
  { id: "m2", name: "Glassmorphism Pack", price: "$5.99", rating: 4.7, downloads: "920", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&q=80" },
  { id: "m3", name: "HDR Color Boosters", price: "$4.50", rating: 4.8, downloads: "1.1k", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" },
  { id: "m4", name: "Soft Shadow Depth", price: "$2.99", rating: 5.0, downloads: "2.4k", image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&q=80" },
  { id: "m5", name: "Particles & Dust Overlay", price: "$6.99", rating: 4.6, downloads: "540", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=400&q=80" },
  { id: "m6", name: "Cyberpunk Edge Glow", price: "$4.99", rating: 4.9, downloads: "1.3k", image: "https://images.unsplash.com/photo-1605142859862-978be7eba909?w=400&q=80" },
];

const IMPACT_FRAME_PACKS: Pack[] = [
  { id: "i1", name: "Street Style Flash", price: "$3.50", rating: 4.9, downloads: "3.2k", image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&q=80" },
  { id: "i2", name: "Vaporwave Overlays", price: "$4.99", rating: 4.8, downloads: "1.8k", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&q=80" },
  { id: "i3", name: "Speed Blur Frames", price: "$2.99", rating: 4.7, downloads: "2.5k", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" },
  { id: "i4", name: "Neon Pulse Vibe", price: "$5.50", rating: 5.0, downloads: "1.1k", image: "https://images.unsplash.com/photo-1605142859862-978be7eba909?w=400&q=80" },
  { id: "i5", name: "Minimalist Insets", price: "$1.99", rating: 4.6, downloads: "4.1k", image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&q=80" },
  { id: "i6", name: "Grainy Film Flash", price: "$4.25", rating: 4.9, downloads: "900", image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80" },
];

const COLOR_CORRECTION_PACKS: Pack[] = [
  { id: "cc1", name: "Moody Teal & Orange", price: "$5.99", rating: 4.9, downloads: "2.1k", image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80" },
  { id: "cc2", name: "Vintage Film Grades", price: "$4.99", rating: 4.8, downloads: "1.4k", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" },
  { id: "cc3", name: "Cyberpunk Glow LUTs", price: "$6.50", rating: 5.0, downloads: "890", image: "https://images.unsplash.com/photo-1605142859862-978be7eba909?w=400&q=80" },
  { id: "cc4", name: "Soft Aesthetic Pastel", price: "$3.99", rating: 4.7, downloads: "3.2k", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&q=80" },
  { id: "cc5", name: "Deep BW Noir", price: "$2.99", rating: 4.6, downloads: "1.1k", image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&q=80" },
  { id: "cc6", name: "Golden Hour Warmth", price: "$4.25", rating: 4.9, downloads: "2.5k", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=400&q=80" },
];

const TEXT_ANIMATION_PACKS: Pack[] = [
  { id: "ta1", name: "Kinetic Typo Pro", price: "$7.99", rating: 5.0, downloads: "1.2k", image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80" },
  { id: "ta2", name: "Modern Title Kit", price: "$5.50", rating: 4.8, downloads: "2.3k", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&q=80" },
  { id: "ta3", name: "Minimal Lower Thirds", price: "$3.99", rating: 4.7, downloads: "4.5k", image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&q=80" },
  { id: "ta4", name: "Glitch Text Master", price: "$4.99", rating: 4.9, downloads: "1.8k", image: "https://images.unsplash.com/photo-1605142859862-978be7eba909?w=400&q=80" },
  { id: "ta5", name: "Neon Sign Animations", price: "$6.25", rating: 4.6, downloads: "720", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=400&q=80" },
  { id: "ta6", name: "Retro UI Text Pack", price: "$4.50", rating: 4.8, downloads: "1.1k", image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?w=400&q=80" },
];

const GLITCH_PACKS: Pack[] = [
  { id: "g1", name: "Analog Static FX", price: "$4.99", rating: 4.9, downloads: "2.4k", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" },
  { id: "g2", name: "Data Mosh Pro", price: "$8.99", rating: 5.0, downloads: "640", image: "https://images.unsplash.com/photo-1605142859862-978be7eba909?w=400&q=80" },
  { id: "g3", name: "RGB Split Madness", price: "$3.50", rating: 4.8, downloads: "3.1k", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=400&q=80" },
  { id: "g4", name: "Signal Loss Overlays", price: "$5.25", rating: 4.7, downloads: "1.2k", image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?w=400&q=80" },
  { id: "g5", name: "Digital Noise Pack", price: "$2.99", rating: 4.9, downloads: "2.8k", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&q=80" },
  { id: "g6", name: "Matrix Rain Effect", price: "$4.50", rating: 4.6, downloads: "500", image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80" },
];

// --- Animation Variants ---

const pageTransition = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.4, ease: "easeInOut" }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.3 }
  }
};

// --- Sub-components ---

interface SortOption {
  label: string;
  key: keyof Pack;
  direction: 'asc' | 'desc';
}

const SORT_OPTIONS: SortOption[] = [
  { label: "High Rating", key: "rating", direction: "desc" },
  { label: "Most Popular", key: "downloads", direction: "desc" },
  { label: "Price: Low to High", key: "price", direction: "asc" },
  { label: "Price: High to Low", key: "price", direction: "desc" },
];

const parseValue = (val: string | number, key: keyof Pack) => {
  if (typeof val === 'number') return val;
  if (key === 'price') return parseFloat(val.replace('$', ''));
  if (key === 'downloads') {
    if (val.includes('k')) return parseFloat(val.replace('k', '')) * 1000;
    return parseFloat(val);
  }
  return val;
};

interface PresetItemProps {
  icon: React.ReactNode;
  label: string;
  isAccent?: boolean;
  onClick?: () => void;
  key?: React.Key;
}

const PresetItem = ({ icon, label, isAccent, onClick }: PresetItemProps) => (
  <motion.div 
    variants={itemVariants}
    whileHover={{ y: -4, scale: 1.02 }}
    onClick={onClick}
    className="group flex flex-col items-center text-center p-6 bg-[rgba(25,25,39,0.7)] backdrop-blur-md border border-[rgba(120,120,180,0.2)] rounded-[2rem] cursor-pointer transition-colors hover:bg-[rgba(40,40,65,0.7)] hover:border-[#b48cff]/45 shadow-lg"
  >
    <div className={`
      flex items-center justify-center w-[54px] h-[54px] mb-4 rounded-[18px] 
      bg-gradient-to-br from-[#202035] to-[#12121f] border border-white/10 shadow-inner
      transition-all group-hover:shadow-[0_8px_18px_rgba(139,92,246,0.3)]
      ${isAccent ? 'text-[#a0f0c0] group-hover:text-[#b8ffd0]' : 'text-[#b8a6ff] group-hover:text-[#d4c4ff]'}
    `}>
      {icon}
    </div>
    <span className="font-semibold text-sm tracking-tight text-[#dcd5ff] leading-tight">
      {label}
    </span>
  </motion.div>
);

const PackCard = ({ pack }: { pack: Pack; key?: React.Key }) => (
  <motion.div
    variants={itemVariants}
    whileHover={{ y: -8 }}
    className="group bg-[#1a1a2e]/60 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-sm cursor-pointer hover:border-violet-500/30 transition-all shadow-xl"
  >
    <div className="relative h-32 overflow-hidden">
      <img src={pack.image} alt={pack.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 text-[10px] font-bold text-yellow-400">
        <Star size={10} fill="currentColor" /> {pack.rating}
      </div>
    </div>
    <div className="p-4 flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <h3 className="text-sm font-bold text-white line-clamp-1">{pack.name}</h3>
        <span className="text-[10px] text-violet-300/60 flex items-center gap-1">
          <Download size={10} /> {pack.downloads} sales
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-white font-black">{pack.price}</span>
        <button className="bg-white text-[#0f0b1a] p-1.5 rounded-full hover:scale-110 transition-transform">
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  </motion.div>
);

// --- Main Components ---

const HomeView = ({ onSelectCategory }: { onSelectCategory: (cat: View) => void; key?: React.Key }) => {
  const presets = [
    { icon: <Film size={28} />, label: "Transition Effects", onClick: () => onSelectCategory(View.TRANSITIONS) },
    { icon: <Layers size={28} />, label: "Main Layer Effects", onClick: () => onSelectCategory(View.MAIN_LAYERS) },
    { icon: <Zap size={28} />, label: "Impact Frames", onClick: () => onSelectCategory(View.IMPACT_FRAMES) },
    { icon: <Palette size={28} />, label: "Color Correction", onClick: () => onSelectCategory(View.COLOR_CORRECTION) },
    { icon: <Type size={28} />, label: "Text Animation Effects", onClick: () => onSelectCategory(View.TEXT_ANIMATION) },
    { icon: <Cpu size={28} />, label: "Glitch Effects", isAccent: true, onClick: () => onSelectCategory(View.GLITCH) },
  ];

  return (
    <motion.div {...pageTransition} className="flex flex-col gap-9">
      {/* Hero Section */}
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-[1.2] tracking-tight text-gradient">
          Professional Alight Motion<br />
          Presets For Modern<br />
          Mobile Editors
        </h1>
        <p className="text-lg text-[#b9b9d4] font-medium leading-relaxed max-w-[92%] -mt-2">
          Save time, improve quality, and create professional-level edits using premium 
          Alight Motion preset packs designed for serious mobile editors.
        </p>
      </div>

      <motion.button 
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center justify-center gap-2.5 px-8 py-3.5 w-fit rounded-full bg-gradient-to-br from-white to-[#e2d9fc] text-[#0f0b1a] font-bold text-lg border border-white/50 shadow-xl shadow-purple-500/20 cursor-pointer"
      >
        EXPLORE PACKS <ArrowRight size={20} />
      </motion.button>

      <motion.div 
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-4"
      >
        {presets.map((preset, idx) => (
          <PresetItem key={idx} {...preset} />
        ))}
      </motion.div>
    </motion.div>
  );
};

interface BrowseViewProps {
  title: string;
  description: string;
  packs: Pack[];
  onBack: () => void;
  footerCard?: React.ReactNode;
  key?: React.Key;
}

const BrowseView = ({ title, description, packs, onBack, footerCard }: BrowseViewProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>(SORT_OPTIONS[0]);

  const filteredAndSortedPacks = packs
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      const valA = parseValue(a[sortBy.key], sortBy.key);
      const valB = parseValue(b[sortBy.key], sortBy.key);
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortBy.direction === 'asc' ? valA - valB : valB - valA;
      }
      return 0;
    });

  return (
    <motion.div {...pageTransition} className="flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#b9b9d4] hover:text-white transition-colors font-semibold group w-fit"
        >
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-colors">
            <ChevronLeft size={18} />
          </div>
          Back to Categories
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient">
              {title}
            </h2>
            <p className="text-md text-[#b9b9d4] font-medium">
              {description}
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={14} />
              <input 
                type="text" 
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-violet-500/50 transition-colors"
              />
            </div>
            
            <div className="relative group w-full sm:w-auto">
              <button className="w-full flex items-center justify-between gap-2 bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-xs font-bold text-[#b9b9d4] hover:text-white transition-colors">
                <span className="flex items-center gap-2">
                  <ArrowUpDown size={14} /> {sortBy.label}
                </span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-48 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 transition-all z-50 p-1">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => setSortBy(opt)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${sortBy.label === opt.label ? 'bg-violet-500 text-white' : 'text-[#b9b9d4] hover:bg-white/5 hover:text-white'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {filteredAndSortedPacks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredAndSortedPacks.map((pack) => (
            <PackCard key={pack.id} pack={pack} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center flex flex-col items-center gap-3 text-[#b9b9d4]">
          <Search size={32} strokeWidth={1} />
          <p>No packs found matching your search.</p>
        </div>
      )}

      {footerCard}
    </motion.div>
  );
};

// --- App Root ---

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  return (
    <div className="flex items-center justify-center min-h-screen p-4 md:p-6 overflow-hidden">
      <motion.main 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative max-w-[780px] w-full glass rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl overflow-hidden h-[90vh] md:h-[800px] flex flex-col"
      >
        {/* Decorative Glows */}
        <div className="absolute -top-16 -right-16 w-56 h-56 bg-radial from-[#b482ff]/20 to-transparent rounded-full pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-radial from-[#82c8ff]/10 to-transparent rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col h-full">
          {/* Global Header - Fixed */}
          <div className="flex items-center justify-between p-8 md:p-14 pb-4 md:pb-6">
            <div 
              className="flex items-center gap-3 cursor-pointer" 
              onClick={() => setCurrentView(View.HOME)}
            >
              <div className="flex items-center justify-center w-10 h-10 md:w-11 md:h-11 bg-gradient-to-br from-purple-400 to-violet-600 rounded-2xl text-white shadow-lg shadow-violet-500/30 transition-transform hover:scale-110">
                <Box size={24} fill="currentColor" />
              </div>
              <span className="font-bold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-[#e0e0ff] to-[#b4a6ff] bg-clip-text text-transparent">
                Web SHOPE
              </span>
            </div>
            
            <div className="flex items-center gap-1.5 px-4 md:px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-[0.7rem] md:text-[0.8rem] font-bold text-[#ddd0ff] tracking-wider uppercase shadow-sm">
              <Crown size={12} className="text-[#c084fc]" /> PRO
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar px-8 md:px-14 pb-14">
            <AnimatePresence mode="wait">
              {currentView === View.HOME && (
                <HomeView key="home" onSelectCategory={(cat) => setCurrentView(cat)} />
              )}
              
              {currentView === View.TRANSITIONS && (
                <BrowseView 
                  key="transitions"
                  title="Transition Effects Shope"
                  description="High-performance Alight Motion transitions to elevate your edit flow."
                  packs={TRANSITION_PACKS}
                  onBack={() => setCurrentView(View.HOME)}
                  footerCard={
                    <div className="p-6 rounded-[2rem] bg-violet-600/10 border border-violet-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
                      <div className="flex flex-col gap-1 text-center md:text-left">
                        <span className="text-white font-bold text-lg">Bundle Offer!</span>
                        <p className="text-violet-300 text-xs">Unlock all Transition Packs at 40% OFF</p>
                      </div>
                      <button className="px-6 py-2.5 bg-violet-500 rounded-full text-white font-bold text-sm shadow-lg shadow-violet-500/40 hover:scale-105 active:scale-95 transition-transform">
                        GET BUNDLE
                      </button>
                    </div>
                  }
                />
              )}

              {currentView === View.MAIN_LAYERS && (
                <BrowseView 
                  key="main-layers"
                  title="Main Layer Effects"
                  description="Stackable visual effects for cinematic depth and texture."
                  packs={MAIN_LAYER_PACKS}
                  onBack={() => setCurrentView(View.HOME)}
                  footerCard={
                    <div className="mt-4 p-5 text-center rounded-[2rem] border border-white/5 bg-white/5">
                      <p className="text-[#9388b0] text-sm">New packs added every month for Pro subscribers.</p>
                    </div>
                  }
                />
              )}

              {currentView === View.IMPACT_FRAMES && (
                <BrowseView 
                  key="impact-frames"
                  title="Impact Frames"
                  description="Surgical-precision frame overlays for rhythm and punch."
                  packs={IMPACT_FRAME_PACKS}
                  onBack={() => setCurrentView(View.HOME)}
                  footerCard={
                    <div className="p-6 rounded-[2rem] bg-amber-500/10 border border-amber-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
                      <div className="flex flex-col gap-1 text-center md:text-left">
                        <span className="text-white font-bold text-lg">New Release!</span>
                        <p className="text-amber-200 text-xs">Street Style Flash pack now available</p>
                      </div>
                      <button className="px-6 py-2.5 bg-amber-500 rounded-full text-white font-bold text-sm shadow-lg shadow-amber-500/40 hover:scale-105 active:scale-95 transition-transform">
                        VIEW PACK
                      </button>
                    </div>
                  }
                />
              )}

              {currentView === View.COLOR_CORRECTION && (
                <BrowseView 
                  key="color-correction"
                  title="Color Correction Shop"
                  description="Pro-grade LUTs and grading presets for dramatic mood."
                  packs={COLOR_CORRECTION_PACKS}
                  onBack={() => setCurrentView(View.HOME)}
                />
              )}

              {currentView === View.TEXT_ANIMATION && (
                <BrowseView 
                  key="text-animation"
                  title="Text animations"
                  description="Kinetic typography and titles ready for your timeline."
                  packs={TEXT_ANIMATION_PACKS}
                  onBack={() => setCurrentView(View.HOME)}
                />
              )}

              {currentView === View.GLITCH && (
                <BrowseView 
                  key="glitch"
                  title="Glitch Effects Shop"
                  description="Distorted reality effects for modern mobile editors."
                  packs={GLITCH_PACKS}
                  onBack={() => setCurrentView(View.HOME)}
                  footerCard={
                    <div className="p-6 rounded-[2rem] bg-emerald-500/10 border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
                      <div className="flex flex-col gap-1 text-center md:text-left">
                        <span className="text-white font-bold text-lg">Pro Feature</span>
                        <p className="text-emerald-300 text-xs">Unlock all Analog Glitch assets in one pack</p>
                      </div>
                      <button className="px-6 py-2.5 bg-emerald-500 rounded-full text-white font-bold text-sm shadow-lg shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-transform">
                        UPGRADE NOW
                      </button>
                    </div>
                  }
                />
              )}
            </AnimatePresence>
            
            {/* Footer Note */}
            <footer className="mt-12 pt-8 border-t border-white/5 flex items-center justify-end gap-1.5 text-xs md:text-sm text-[#9388b0] font-medium">
              <Smartphone size={16} /> mobile editor essentials
            </footer>
          </div>
        </div>
      </motion.main>
    </div>
  );
}

