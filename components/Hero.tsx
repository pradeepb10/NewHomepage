"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { HERO_CONTENT } from "@/lib/data";
import { useRef } from "react";
import Image from "next/image";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background with subtle gradient shift */}
            <div className="absolute inset-0 bg-gradient-to-br from-dell-navy via-black to-dell-navy animate-gradient-shift z-0" />

            {/* Content Container */}
            <div className="container mx-auto px-4 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-left"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-dell-blue font-semibold tracking-wider mb-4 uppercase"
                    >
                        G Series 15 5530
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        {HERO_CONTENT.headline}
                    </h1>
                    <p className="text-xl text-gray-300 mb-8 max-w-lg">
                        {HERO_CONTENT.subtext}
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={() => document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' })}
                            className="bg-dell-blue text-white px-8 py-4 rounded-full font-semibold hover:bg-dell-blue/90 transition-all hover:scale-105"
                        >
                            Explore Features
                        </button>
                        <button
                            onClick={() => document.getElementById('ports')?.scrollIntoView({ behavior: 'smooth' })}
                            className="border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all"
                        >
                            See Ports
                        </button>
                    </div>
                </motion.div>

                {/* Hero Image */}
                <motion.div style={{ y, opacity }} className="relative aspect-video rounded-xl bg-transparent shadow-2xl overflow-hidden border-none">
                    <Image
                        src="/hero-laptop.png"
                        alt="Dell G15 5530 Gaming Laptop"
                        fill
                        className="object-contain drop-shadow-2xl"
                        priority
                    />
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
            </motion.div>
        </section>
    );
}
