import React from 'react';
import { motion } from 'framer-motion';

const Background = ({ children }) => {
    // Generate some random positions for the "bills"
    const bills = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5,
        duration: 10 + Math.random() * 20,
    }));

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900">
            {/* Floating Bills Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                {bills.map((bill) => (
                    <motion.div
                        key={bill.id}
                        className="absolute text-green-300"
                        initial={{
                            x: `${bill.x}vw`,
                            y: `${bill.y}vh`,
                            rotate: bill.rotation,
                            scale: bill.scale,
                        }}
                        animate={{
                            y: [
                                `${bill.y}vh`,
                                `${(bill.y + 50) % 100}vh`,
                                `${(bill.y + 100) % 100}vh`,
                            ],
                            rotate: [bill.rotation, bill.rotation + 180, bill.rotation + 360],
                        }}
                        transition={{
                            duration: bill.duration,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    >
                        {/* Simple Bill Icon */}
                        <svg
                            width="60"
                            height="30"
                            viewBox="0 0 60 30"
                            fill="currentColor"
                            className="drop-shadow-lg"
                        >
                            <rect x="0" y="0" width="60" height="30" rx="4" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2" />
                            <circle cx="30" cy="15" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
                            <text x="30" y="20" fontSize="12" textAnchor="middle" fill="currentColor" fontWeight="bold">$</text>
                            <circle cx="8" cy="15" r="2" fill="currentColor" />
                            <circle cx="52" cy="15" r="2" fill="currentColor" />
                        </svg>
                    </motion.div>
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center p-4">
                {children}
            </div>

            {/* Watermark */}
            <div className="absolute bottom-4 right-4 z-20">
                <div className="px-4 py-2 bg-black/20 backdrop-blur-md border border-white/10 rounded-full shadow-xl group cursor-default transition-all hover:bg-black/30 hover:scale-105">
                    <p className="text-xs font-mono text-green-100/80 tracking-widest uppercase flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]"></span>
                        Developed by <span className="font-bold text-white">AzoreDev</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Background;
