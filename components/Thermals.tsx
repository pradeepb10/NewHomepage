"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Thermals() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // Heat map intensity simulation
    const heatOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);
    const gradientScale = useTransform(scrollYProgress, [0.2, 0.5], [0.8, 1.2]);

    return (
        <section id="thermals" ref={ref} className="py-32 bg-gray-900 relative overflow-hidden">

            {/* Dynamic Thermal Background */}
            <motion.div
                style={{ opacity: heatOpacity, scale: gradientScale }}
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/20 via-orange-500/10 to-transparent pointer-events-none"
            />

            <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-alienware-blue uppercase tracking-widest font-semibold text-sm mb-4 block">Alienware-inspired Thermal Design</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Optimal cooling under pressure.</h2>
                    <p className="max-w-2xl text-lg text-gray-300 mx-auto mb-12">
                        Inspired by Alienware, our thermal design features an extensive cooling solution that works as hard as your hardware.
                    </p>
                </motion.div>

                {/* Visual Representation of Airflow */}
                <div className="w-full max-w-4xl h-[400px] border border-white/10 rounded-2xl bg-black/40 relative backdrop-blur-sm flex items-center justify-center overflow-hidden">
                    {/* Grid Lines */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

                    {/* Fans */}
                    <div className="flex gap-20">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, ease: "linear", duration: 2 }}
                            className="w-32 h-32 rounded-full border-4 border-dashed border-cyan-500/30 flex items-center justify-center"
                        >
                            <div className="w-4 h-4 bg-cyan-500/50 rounded-full" />
                        </motion.div>
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ repeat: Infinity, ease: "linear", duration: 2 }}
                            className="w-32 h-32 rounded-full border-4 border-dashed border-cyan-500/30 flex items-center justify-center"
                        >
                            <div className="w-4 h-4 bg-cyan-500/50 rounded-full" />
                        </motion.div>
                    </div>

                    {/* Airflow Arrows */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <motion.div
                            animate={{ y: [100, -100], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute w-1 h-20 bg-gradient-to-t from-transparent via-cyan-400 to-transparent"
                            style={{ left: '30%' }}
                        />
                        <motion.div
                            animate={{ y: [100, -100], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                            className="absolute w-1 h-20 bg-gradient-to-t from-transparent via-cyan-400 to-transparent"
                            style={{ right: '30%' }}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 text-left max-w-4xl w-full">
                    <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                        <h4 className="text-white font-bold text-lg mb-2">Dual Intake, Quad Exhaust</h4>
                        <p className="text-gray-400 text-sm">Ensures optimal airflow and consistent cooling during intense sessions.</p>
                    </div>
                    <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                        <h4 className="text-white font-bold text-lg mb-2">Copper Heat Pipes</h4>
                        <p className="text-gray-400 text-sm">Efficiently pulls heat away from the CPU and GPU to keep performance high.</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
