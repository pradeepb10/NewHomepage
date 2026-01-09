"use client";

import { motion } from "framer-motion";

export default function CTA() {
    const downloadSpecs = () => {
        // Create a simple text blob for specs
        const text = `Dell G15 5530 Specifications\n\n- Processor: Intel Core HX-Series (varies by config)\n- Graphics: NVIDIA GeForce RTX (varies by config)\n- Display: 15.6" FHD (varies by config)\n- Memory: DDR5 (varies by config)\n- Storage: NVMe SSD (varies by config)\n- Ports: 1x HDMI 2.1, 3x USB 3.2 Gen 1 Type-A, 1x USB-C 3.2 Gen 2 (DP alt mode), 1x RJ45, 1x Headset jack\n- Battery: 56Wh or 86Wh\n\nVisit Dell.com for full details.`;
        const element = document.createElement("a");
        const file = new Blob([text], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "Dell_G15_5530_Specs.txt";
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
        document.body.removeChild(element);
    };

    return (
        <section id="cta" className="py-32 bg-gradient-to-t from-dell-blue/20 to-dell-navy text-center">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">Ready to Play?</h2>
                    <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                        Experience the new Dell G15 5530 today. Configure your perfect machine or download the full spec sheet to learn more.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="bg-dell-blue text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-dell-blue/90 shadow-lg hover:shadow-dell-blue/50 transition-all hover:-translate-y-1">
                            Configure & Buy
                        </button>
                        <button
                            onClick={downloadSpecs}
                            className="bg-transparent border border-white/30 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
                        >
                            Download Specs
                        </button>
                    </div>

                    <p className="mt-8 text-xs text-gray-500">
                        Link takes you to external configuration page.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
