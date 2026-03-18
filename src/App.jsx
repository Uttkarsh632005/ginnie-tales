import { motion, AnimatePresence } from "framer-motion";

function App() {
  return (
    <div className="h-screen w-screen bg-gradient-to-b from-[#1e3a8a] via-[#3b82f6] to-[#60a5fa] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* --- LAYER 1: HEAVY CLOUD OVERLAY (Full Screen Cover) --- */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-[100] bg-white pointer-events-none flex items-center justify-center"
          style={{ filter: 'blur(40px)' }}
        >
          {/* Ye 2 bade badal puri screen dhak lenge starting mein */}
          <motion.div 
            initial={{ scale: 2 }}
            animate={{ scale: 5, x: '-100vw' }} // Fixed: Added quotes
            transition={{ duration: 2, delay: 0.9 }}
            className="text-[300px] md:text-[600px] absolute"
          >☁️</motion.div>
          <motion.div 
            initial={{ scale: 2 }}
            animate={{ scale: 5, x: '100vw' }} // Fixed: Added quotes
            transition={{ duration: 2, delay: 0.8 }}
            className="text-[300px] md:text-[600px] absolute"
          >☁️</motion.div>
        </motion.div>
      </AnimatePresence>

      {/* --- LAYER 2: THE GINNIE (Optimized for Mobile/Desktop) --- */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2, type: "spring", stiffness: 50 }}
        className="z-20 relative flex flex-col items-center smooth-gpu"
      >
        <motion.img 
          src="/ginnie.png" 
          alt="GinnieTales" 
          className="w-64 md:w-[480px] drop-shadow-[0_0_50px_rgba(255,255,255,0.8)]"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* --- LAYER 3: BRAND TEXT --- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.8 }}
          className="text-center mt-6 md:mt-12 px-4"
        >
          {/* Fixed: Correct closing tag for motion.h1 */}
          <motion.h1 className="text-white text-5xl md:text-9xl font-black italic tracking-tighter">
            Ginnie<span className="text-yellow-400">Tales</span>
          </motion.h1>
          
          <motion.p 
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-white uppercase font-bold mt-4 text-xs md:text-2xl tracking-[6px] md:tracking-[15px]"
          >
            Coming Soon
          </motion.p>
        </motion.div>
      </motion.div>

      {/* --- LAYER 4: LIGHTWEIGHT SPARKLES (Performance Optimized) --- */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            className="absolute text-white text-xl"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          >✨</motion.div>
        ))}
      </div>

    </div>
  );
}

export default App;