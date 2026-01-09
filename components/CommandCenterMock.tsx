"use client";

import { motion } from "framer-motion";

export default function CommandCenterMock() {
    return (
        <section id="software" className="py-24 bg-dell-navy overflow-hidden">
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Total Command</h2>
                    <p className="text-lg text-gray-300 mb-8">
                        Control more than ever with the all-new Alienware Command Center.
                    </p>

                    <ul className="space-y-6">
                        <li className="flex gap-4">
                            <div className="w-12 h-12 bg-alienware-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span className="text-alienware-blue font-bold">01</span>
                            </div>
                            <div>
                                <h4 className="text-white font-bold mb-1">Presets and Overclocking</h4>
                                <p className="text-gray-400 text-sm">Fine-tune your performance settings to squeeze every drop of power.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="w-12 h-12 bg-alienware-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span className="text-alienware-blue font-bold">02</span>
                            </div>
                            <div>
                                <h4 className="text-white font-bold mb-1">Performance Overlay</h4>
                                <p className="text-gray-400 text-sm">Monitor CPU, GPU, and thermal stats in real-time while you game.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="w-12 h-12 bg-alienware-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span className="text-alienware-blue font-bold">03</span>
                            </div>
                            <div>
                                <h4 className="text-white font-bold mb-1">AlienFX Lighting</h4>
                                <p className="text-gray-400 text-sm">Customize your lighting zones to match your setup (on supported keyboards).</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Fake UI Widget */}
                <motion.div
                    initial={{ opacity: 0, x: 50, rotateY: -10 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "backOut" }}
                    className="relative bg-black/80 border border-white/20 rounded-xl p-6 shadow-2xl backdrop-blur-md"
                >
                    {/* Mock Header */}
                    <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                        <div className="text-white font-bold tracking-wider">ALIENWARE COMMAND CENTER</div>
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                        </div>
                    </div>

                    {/* Mock Gauges */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Gauge 1 */}
                        <div className="bg-white/5 p-4 rounded-lg">
                            <div className="text-xs text-gray-400 mb-2">CPU FREQUENCY</div>
                            <div className="text-2xl font-mono text-alienware-blue">4.8 GHz</div>
                            <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "80%" }}
                                    transition={{ duration: 1.5, delay: 0.5 }}
                                    className="h-full bg-alienware-blue shadow-[0_0_10px_#00C3F3]"
                                />
                            </div>
                        </div>
                        {/* Gauge 2 */}
                        <div className="bg-white/5 p-4 rounded-lg">
                            <div className="text-xs text-gray-400 mb-2">GPU CLOCK</div>
                            <div className="text-2xl font-mono text-purple-400">2100 MHz</div>
                            <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "65%" }}
                                    transition={{ duration: 1.5, delay: 0.7 }}
                                    className="h-full bg-purple-400 shadow-[0_0_10px_#A78BFA]"
                                />
                            </div>
                        </div>
                        {/* Gauge 3 */}
                        <div className="bg-white/5 p-4 rounded-lg">
                            <div className="text-xs text-gray-400 mb-2">TEMP (CPU)</div>
                            <div className="text-2xl font-mono text-orange-400">75°C</div>
                            <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "45%" }}
                                    transition={{ duration: 1.5, delay: 0.9 }}
                                    className="h-full bg-orange-400"
                                />
                            </div>
                        </div>
                        {/* Gauge 4 */}
                        <div className="bg-white/5 p-4 rounded-lg">
                            <div className="text-xs text-gray-400 mb-2">RAM USAGE</div>
                            <div className="text-2xl font-mono text-green-400">12.4 GB</div>
                            <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "70%" }}
                                    transition={{ duration: 1.5, delay: 1.1 }}
                                    className="h-full bg-green-400"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <button className="text-xs text-gray-500 uppercase tracking-widest border border-white/10 px-4 py-2 rounded hover:bg-white/5 transition-colors">
                            Game Shift Active
                        </button>
                    </div>
                </motion.div>

                <div className="col-span-1 lg:col-span-2 text-center mt-12">
                    <p className="text-xs text-gray-500 italic">Illustration. Features depend on installed software and configuration.</p>
                </div>

            </div>
        </section>
    );
}
