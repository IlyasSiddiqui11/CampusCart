import React, { useEffect, useRef, useState } from 'react';
import { useScroll, motion, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const FRAME_COUNT = 192;

export default function CartScrollScene() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameString = String(i).padStart(5, '0');
      img.src = `/cart-sequence/${frameString}.jpg`;
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Update canvas
  useEffect(() => {
    if (imagesLoaded !== FRAME_COUNT) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Support high DPI screens
    const dpr = window.devicePixelRatio || 1;

    const setSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    }
    setSize();

    const render = (progress) => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(progress * FRAME_COUNT)
      );
      const img = images[frameIndex];
      if (img) {
        const width = window.innerWidth;
        const height = window.innerHeight;

        // Clear background
        ctx.fillStyle = "#E1E2E3";
        ctx.fillRect(0, 0, width, height);
        
        // object-contain logic but ensuring it fills or centers perfectly
        const scale = Math.min(width / img.width, height / img.height);
        const x = (width / 2) - (img.width / 2) * scale;
        const y = (height / 2) - (img.height / 2) * scale;
        
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    render(0);
    const unsubscribe = scrollYProgress.on('change', render);
    
    const handleResize = () => {
      setSize();
      render(scrollYProgress.get());
    };

    window.addEventListener('resize', handleResize);
    
    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [imagesLoaded, scrollYProgress, images]);

  // Transitions mapping based on scroll percentage
  const op0 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y0 = useTransform(scrollYProgress, [0, 0.2], [40, -40]);

  const op30 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y30 = useTransform(scrollYProgress, [0.2, 0.3, 0.5], [40, 0, -40]);

  const op60 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
  const y60 = useTransform(scrollYProgress, [0.5, 0.6, 0.75], [40, 0, -40]);

  const op80 = useTransform(scrollYProgress, [0.75, 0.8, 0.9, 0.92], [0, 1, 1, 0]);
  const y80 = useTransform(scrollYProgress, [0.75, 0.8, 0.92], [40, 0, -40]);

  const op95 = useTransform(scrollYProgress, [0.93, 0.95, 1], [0, 1, 1]);
  const y95 = useTransform(scrollYProgress, [0.93, 0.95], [40, 0]);

  if (imagesLoaded < FRAME_COUNT) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-campusBg text-gray-900">
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-campusYellow border-t-campusBlue"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading campus gear... {Math.round((imagesLoaded / FRAME_COUNT) * 100)}%</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full bg-campusBg" style={{ height: '400vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Studio-light vignette */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(225,226,227,0.7)_100%)] z-10" />
        
        {/* Particle dots substitute - nice noise overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay z-10" style={{ backgroundImage: 'radial-gradient(circle, #7FA9C9 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-0"
        />

        <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-center px-8 md:px-24 max-w-7xl mx-auto w-full h-full">
          
          <motion.div style={{ opacity: op0, y: y0 }} className="absolute inset-0 flex flex-col items-center justify-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight text-center max-w-2xl bg-white/30 backdrop-blur-sm p-4 rounded-3xl">
              Campus Essentials. Delivered Smart.
            </h1>
          </motion.div>

          <motion.div style={{ opacity: op30, y: y30 }} className="absolute inset-0 flex flex-col items-start justify-center">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 max-w-md bg-white/40 backdrop-blur-sm p-6 rounded-3xl shadow-sm border border-white/50">
              Everything for your semester.
            </h2>
          </motion.div>

          <motion.div style={{ opacity: op60, y: y60 }} className="absolute inset-0 flex flex-col items-end justify-center">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 max-w-md text-right bg-campusYellow/20 backdrop-blur-sm p-6 rounded-3xl shadow-sm border border-campusYellow/30">
              Study smarter.
            </h2>
          </motion.div>

          <motion.div style={{ opacity: op80, y: y80 }} className="absolute inset-0 flex flex-col items-center justify-center pt-48">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 text-center bg-campusBlue/10 backdrop-blur-sm p-6 rounded-3xl shadow-sm border border-campusBlue/20">
              Carry less stress.
            </h2>
          </motion.div>

          <motion.div style={{ opacity: op95, y: y95 }} className="absolute inset-0 flex flex-col items-center justify-end pb-24 md:pb-32 pointer-events-auto">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-8 bg-white/50 backdrop-blur-md px-6 py-2 rounded-2xl shadow-sm">
              Start Shopping Now
            </h2>
            <Link to="/marketplace">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(127, 169, 201, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-campusBlue text-white font-semibold text-lg px-8 py-4 rounded-full shadow-lg transition-all hover:bg-[#6893B3] flex items-center gap-2 pointer-events-auto"
              >
                Explore Essentials 
                <span className="text-xl">→</span>
              </motion.button>
            </Link>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
