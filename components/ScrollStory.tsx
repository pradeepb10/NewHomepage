"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PERFORMANCE_STEPS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ScrollStory() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeStep, setActiveStep] = useState(0);

    // We'll use a sticky scroll approach.
    // The container will be very tall (300vh), and the content will stick.

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    useEffect(() => {
        // Manually map scroll progress to step index for simplified logic
        const unsubscribe = scrollYProgress.on("change", (latest) => {
            if (latest < 0.33) setActiveStep(0);
            else if (latest < 0.66) setActiveStep(1);
            else setActiveStep(2);
        });
        return () => unsubscribe();
    }, [scrollYProgress]);

    return (
        <section id="performance" ref={containerRef} className="h-[300vh] relative bg-black">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

                {/* Visual Background Morphing based on step */}
                <div className="absolute inset-0 w-full h-full opacity-30 transition-colors duration-700">
                    <div className={cn("absolute inset-0 bg-gradient-to-br transition-opacity duration-700 from-blue-900 to-black", activeStep === 0 ? "opacity-100" : "opacity-0")} />
                    <div className={cn("absolute inset-0 bg-gradient-to-br transition-opacity duration-700 from-green-900 to-black", activeStep === 1 ? "opacity-100" : "opacity-0")} />
                    <div className={cn("absolute inset-0 bg-gradient-to-br transition-opacity duration-700 from-orange-900 to-black", activeStep === 2 ? "opacity-100" : "opacity-0")} />
                </div>

                <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">

                    {/* Dynamic Text Content */}
                    <div className="order-2 md:order-1 h-[300px] flex flex-col justify-center">
                        {PERFORMANCE_STEPS.map((step, index) => (
                            activeStep === index && (
                                <motion.div
                                    key={step.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute max-w-lg"
                                >
                                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{step.title}</h2>
                                    <p className="text-xl text-gray-300">{step.description}</p>
                                </motion.div>
                            )
                        ))}
                    </div>

                    {/* Morphing Visual Placeholder */}
                    <div className="order-1 md:order-2 flex justify-center items-center h-[400px]">
                        <motion.div
                            key={activeStep}
                            initial={{ scale: 0.8, opacity: 0, rotateY: 90 }}
                            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                            transition={{ type: "spring", stiffness: 100 }}
                            className="w-[300px] h-[300px] rounded-3xl border-2 border-white/10 bg-white/5 backdrop-blur-3xl flex items-center justify-center relative overflow-hidden shadow-2xl"
                        >
                            {/* Simulated Content based on Step */}
                            {activeStep === 0 && <span className="text-9xl font-black text-blue-500/20">CPU</span>}
                            {activeStep === 1 && <span className="text-9xl font-black text-green-500/20">RTX</span>}
                            {activeStep === 2 && <span className="text-9xl font-black text-orange-500/20">G</span>}
                        </motion.div>
                    </div>

                </div>

                {/* Step Indicators */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                    {PERFORMANCE_STEPS.map((_, idx) => (
                        <div
                            key={idx}
                            className={cn(
                                "w-2 h-2 rounded-full transition-all duration-300",
                                activeStep === idx ? "bg-white scale-150" : "bg-white/20"
                            )}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
