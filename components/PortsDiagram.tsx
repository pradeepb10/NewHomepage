"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTS } from "@/lib/data";

export default function PortsDiagram() {
    const [activePort, setActivePort] = useState(PORTS[0]);

    return (
        <section id="ports" className="py-24 bg-dell-navy text-white">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Connectivity</h2>
                    <p className="text-gray-400">Rear and side ports for a clean battle station.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Details Panel (Left Side on Desktop) */}
                    <div className="flex flex-col justify-center order-2 lg:order-1">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activePort.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="bg-white/5 p-8 rounded-2xl border border-white/10 min-h-[200px]"
                            >
                                <div className="text-dell-blue mb-2 text-sm font-mono tracking-widest uppercase">Selected Port</div>
                                <h3 className="text-2xl font-bold mb-4">{activePort.name}</h3>
                                <p className="text-gray-300 leading-relaxed text-lg">{activePort.description}</p>
                            </motion.div>
                        </AnimatePresence>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="p-4 bg-black/20 rounded-lg border border-white/5">
                                <div className="text-2xl font-bold text-white mb-1">3x</div>
                                <div className="text-xs text-gray-400 uppercase">USB Type-A</div>
                            </div>
                            <div className="p-4 bg-black/20 rounded-lg border border-white/5">
                                <div className="text-2xl font-bold text-white mb-1">1x</div>
                                <div className="text-xs text-gray-400 uppercase">USB Type-C</div>
                            </div>
                        </div>
                        <p className="mt-6 text-xs text-gray-500">
                            Media card reader: Not supported
                        </p>
                    </div>

                    {/* Interactive Diagram Area (Right Side on Desktop) */}
                    <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl border border-white/10 flex items-center justify-center p-8 shadow-2xl overflow-hidden min-h-[400px] order-1 lg:order-2">

                        {/* Stylized Laptop Back/IO View */}
                        <div className="relative w-full aspect-[3/2] max-w-sm">

                            {/* Base (Keyboard Deck) */}
                            <div className="absolute inset-0 bg-[#1a1a1a] rounded-2xl border-2 border-white/5 shadow-inner">
                                {/* Hinge / Thermal Shelf */}
                                <div className="absolute top-0 left-0 right-0 h-16 bg-[#0f0f0f] rounded-t-xl border-b border-white/5" />

                                {/* Keyboard Area Placeholder */}
                                <div className="absolute top-24 left-4 right-4 bottom-4 bg-[#151515] rounded-lg border border-white/5 flex items-center justify-center">
                                    <span className="text-white/5 font-black text-4xl select-none">DELL</span>
                                </div>
                            </div>

                            {/* Hotspots Overlay */}
                            {PORTS.map((port, idx) => (
                                <button
                                    key={port.id}
                                    onClick={() => setActivePort(port)}
                                    className={`absolute w-6 h-6 -ml-3 -mt-3 rounded-full flex items-center justify-center transition-all duration-300 z-20 group focus:outline-none ${activePort.id === port.id ? "scale-125" : "hover:scale-110"}`}
                                    style={{ top: port.position.top, left: port.position.left }}
                                    aria-label={`View details for ${port.name}`}
                                >
                                    {/* Outer Ring */}
                                    <span className={`absolute inset-0 rounded-full opacity-75 ${activePort.id === port.id ? "bg-dell-blue animate-ping" : "bg-white/20 group-hover:bg-dell-blue/50"}`} />
                                    {/* Inner Dot */}
                                    <span className={`relative w-3 h-3 rounded-full shadow-sm ${activePort.id === port.id ? "bg-dell-blue" : "bg-white"}`} />
                                </button>
                            ))}
                        </div>

                        {/* Hint Text */}
                        <div className="absolute bottom-6 text-center w-full">
                            <p className="text-xs text-white/30 uppercase tracking-widest">Interactive View</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
