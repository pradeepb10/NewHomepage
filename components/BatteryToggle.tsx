"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BATTERY_OPTIONS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function BatteryToggle() {
    const [selectedIdx, setSelectedIdx] = useState(1); // Default to larger battery
    const selectedBattery = BATTERY_OPTIONS[selectedIdx];

    return (
        <section id="battery" className="py-24 bg-black relative">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Power That Lasts</h2>
                    <p className="text-gray-400">Choose the capacity that fits your lifestyle.</p>
                </div>

                {/* Toggle Controls */}
                <div className="flex justify-center mb-12">
                    <div className="inline-flex bg-white/10 p-1 rounded-full">
                        {BATTERY_OPTIONS.map((opt, idx) => (
                            <button
                                key={opt.wh}
                                onClick={() => setSelectedIdx(idx)}
                                className={cn(
                                    "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                                    selectedIdx === idx ? "bg-dell-blue text-white shadow-lg" : "text-gray-400 hover:text-white"
                                )}
                            >
                                {opt.wh}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Display Card */}
                <div className="relative h-64">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedIdx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ type: "spring", duration: 0.5 }}
                            className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between shadow-2xl"
                        >
                            <div className="text-center md:text-left mb-6 md:mb-0">
                                <div className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">
                                    {/* Number Counter Animation Placeholder - Just static for now but animated entry */}
                                    {selectedBattery.wh}
                                </div>
                                <div className="text-xl text-dell-blue font-medium mt-2">{selectedBattery.cells} {selectedBattery.type}</div>
                            </div>

                            <div className="space-y-4 md:text-right">
                                <div className="flex items-center gap-3 md:justify-end text-white">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                    {selectedBattery.feature}
                                </div>
                                <p className="text-gray-400 text-sm max-w-xs">
                                    Rapidly charge your device with ExpressCharge Boost functionality, getting you back in the game faster.
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <p className="text-center text-xs text-gray-600 mt-12">
                    Battery capacity and runtime vary by configuration and usage.
                </p>
            </div>
        </section>
    );
}
