"use client";

import { motion } from "framer-motion";
import { REVIEWS } from "@/lib/data";
import { Star } from "lucide-react";

export default function Testimonials() {
    return (
        <section className="py-24 bg-black border-t border-white/10">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Community Feedback</h2>
                    <p className="text-gray-400">See what others are saying about the G Series.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {REVIEWS.map((review, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white/5 p-8 rounded-xl border border-white/10 relative"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-4 h-4 ${i < Math.floor(review.rating) ? "text-dell-blue fill-dell-blue" : "text-gray-600"}`}
                                    />
                                ))}
                            </div>
                            <p className="text-gray-300 italic mb-6">"{review.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600" />
                                <div>
                                    <div className="text-white text-sm font-semibold">{review.author}</div>
                                    <div className="text-xs text-gray-500">Sample Testimonial</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
