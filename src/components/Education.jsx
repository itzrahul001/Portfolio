import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import { education } from '../data/education';

const Education = () => {
    return (
        <section id="education" className="py-20 bg-primary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Education</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    {education.map((edu, index) => (
                        <motion.div
                            key={edu.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className="relative pl-8 pb-12 last:pb-0 border-l-2 border-gray-800"
                        >
                            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent shadow-[0_0_10px_rgba(56,189,248,0.5)]"></div>

                            <div className="bg-secondary/50 p-6 rounded-xl border border-gray-800 hover:border-accent/30 transition-colors">
                                <div className="flex items-center gap-3 mb-2">
                                    <FaGraduationCap className="text-accent text-xl" />
                                    <span className="text-sm text-accent font-mono">{edu.year}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                                <h4 className="text-lg text-gray-400 mb-4">{edu.institution}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {edu.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
