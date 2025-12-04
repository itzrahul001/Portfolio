import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Link } from 'react-scroll';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8 pt-20">
            <div className="text-center z-10 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-accent text-lg sm:text-xl font-mono mb-4">Hello, I'm</h2>
                    <h1 className="text-5xl sm:text-7xl font-bold mb-6 tracking-tight">
                        Rahul Yadav
                    </h1>
                    <div className="text-2xl sm:text-4xl text-gray-400 font-semibold mb-8 h-[60px]">
                        <span className="text-neon">
                            <Typewriter
                                words={['Java Full Stack Developer', 'React Developer', 'Software Engineer']}
                                loop={0}
                                cursor
                                cursorStyle='_'
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1000}
                            />
                        </span>
                    </div>

                    <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                        I build scalable, secure, and responsive web applications using modern technologies like Spring Boot, React, and Cloud services.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            className="px-8 py-3 bg-accent text-primary font-bold rounded-full hover:bg-blue-400 transition-all transform hover:scale-105 cursor-pointer shadow-lg shadow-blue-500/20"
                        >
                            View Projects
                        </Link>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            className="px-8 py-3 border-2 border-accent text-accent font-bold rounded-full hover:bg-accent/10 transition-all transform hover:scale-105 cursor-pointer"
                        >
                            Contact Me
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >

            </motion.div>
        </section>
    );
};

export default Hero;
