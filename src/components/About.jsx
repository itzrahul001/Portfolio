import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const About = () => {
    return (
        <section id="about" className="py-20 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="flex flex-col md:flex-row items-center gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="w-full md:w-1/3"
                    >
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-accent to-neon rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                            <img
                                src="#"
                                alt="Rahul Yadav"
                                className=" relative rounded-lg shadow-2xl w-full object-cover transform transition duration-500 hover:scale-[1.02]"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="w-full md:w-2/3"
                    >
                        <h3 className="text-2xl font-bold text-white mb-4">
                            I'm a <span className="text-accent">Java Full Stack Developer</span> based in India.
                        </h3>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            I am a passionate developer with a strong foundation in Java and modern web technologies.
                            Currently pursuing my MCA in Data Science & AI at Gautam Buddha University, I love building
                            efficient, scalable, and user-friendly applications. My expertise spans across the full stack,
                            from designing intuitive front-end interfaces to architecting robust back-end systems.
                        </p>

                        <div className="mb-6">
                            <h4 className="text-xl font-semibold text-white mb-3">Tech Stack</h4>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span
                                        key={skill.name}
                                        className="px-3 py-1 bg-primary/50 border border-gray-700 rounded-full text-sm text-gray-300 hover:border-accent hover:text-accent transition-colors cursor-default"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="text-center">
                                <h4 className="text-3xl font-bold text-accent">3+</h4>
                                <p className="text-sm text-gray-400">Projects Completed</p>
                            </div>
                            <div className="w-px bg-gray-700"></div>
                            <div className="text-center">
                                <h4 className="text-3xl font-bold text-accent">1+</h4>
                                <p className="text-sm text-gray-400">Years Coding</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
