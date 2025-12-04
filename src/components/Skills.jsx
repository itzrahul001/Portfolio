import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const Skills = () => {
    // Group skills by category
    const categories = ['Frontend', 'Backend', 'Database', 'Tools'];

    return (
        <section id="skills" className="py-20 bg-primary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">My Skills</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Here are the technologies and tools I work with to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((category, catIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1, duration: 0.5 }}
                            className="bg-secondary/50 p-6 rounded-xl border border-gray-800 hover:border-accent/50 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-white mb-6 text-center border-b border-gray-700 pb-2">
                                {category}
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                {skills
                                    .filter((skill) => skill.category === category)
                                    .map((skill, index) => (
                                        <div key={index} className="flex flex-col items-center gap-2 group">
                                            <div className="p-3 bg-primary rounded-lg group-hover:text-accent transition-colors transform group-hover:scale-110 duration-300">
                                                <skill.icon size={32} />
                                            </div>
                                            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
                                                {skill.name}
                                            </span>
                                        </div>
                                    ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
