import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-secondary py-8 mt-20 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="text-2xl font-bold text-accent font-mono">&lt;Rahul /&gt;</span>
                        <p className="text-gray-400 text-sm mt-2">Building digital experiences that matter.</p>
                    </div>

                    <div className="flex space-x-6">
                        <a href="https://github.com/itzrahul001" className="text-gray-400 hover:text-accent transition-colors">
                            <FaGithub size={24} />
                        </a>
                        <a href="https://www.linkedin.com/in/rahul-yadav-302a6b1a8/" className="text-gray-400 hover:text-accent transition-colors">
                            <FaLinkedin size={24} />
                        </a>
                        <a href="https://x.com/rahul_ydv0421" className="text-gray-400 hover:text-accent transition-colors">
                            <FaTwitter size={24} />
                        </a>
                        <a href="mailto:rahulyadav96962004@gmail.com" className="text-gray-400 hover:text-accent transition-colors">
                            <FaEnvelope size={24} />
                        </a>
                    </div>
                </div>
                <div className="mt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Rahul Yadav. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
