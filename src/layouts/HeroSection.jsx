import { Github, Linkedin, Mail } from 'lucide-react';
import useLogic from '../hooks/useLogic';
import { fadeInUp, staggerContainer } from '../motionStyles/motionStyles';
import { motion, AnimatePresence } from 'framer-motion';
import { hr } from 'framer-motion/client';

export default function HeroSection() {
    const { scrollToSection } = useLogic();

    return (
        <section
            id="hero"
            className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        >
            {/* Animated Background Elements */}
            <motion.div
                className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.5, 0.3, 0.5],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-8"
                >
                    <motion.div variants={fadeInUp} className="space-y-6">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                delay: 0.2,
                                type: 'spring',
                                stiffness: 200,
                            }}
                        >
                            {/* <Sparkles className="inline-block text-blue-400 mb-4" size={40} /> */}
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="text-5xl sm:text-7xl font-bold tracking-tight"
                        >
                            Build amazing things
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-xl text-slate-400 max-w-3xl mx-auto"
                        >
                            Frontend developer building responsive and
                            interactive web applications. Skilled in React.js,
                            Tailwind CSS, and modern web technologies.
                        </motion.p>
                    </motion.div>

                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-wrap gap-4 justify-center"
                    >
                        <motion.button
                            onClick={() => scrollToSection('projects')}
                            className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View My Work
                        </motion.button>
                        <motion.button
                            onClick={() => scrollToSection('contact')}
                            className="px-8 py-3 border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-slate-100 rounded-lg font-medium transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Get in Touch
                        </motion.button>
                    </motion.div>

                    <motion.div
                        variants={fadeInUp}
                        className="flex gap-4 pt-8 justify-center"
                    >
                        {[
                            { icon: Github, href: 'https://github.com/mim581' },
                            { icon: Linkedin, href: 'www.linkedin.com' },
                            { icon: Mail, href: 'mimm68584@gmail.com' },
                        ].map((item, idx) => {
                            const Icon = item.icon;

                            return (
                                <motion.a
                                    target='_blank'
                                    key={idx}
                                    href={item.href}
                                    whileHover={{ scale: 1.2, y: -5 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="text-slate-400 hover:text-blue-400 transition-colors"
                                >
                                    <Icon size={24} />
                                </motion.a>
                            );
                        })}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
