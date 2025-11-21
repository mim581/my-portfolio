import { motion, AnimatePresence } from "framer-motion";
import useLogic from "../hooks/useLogic";
import { Menu, X } from "lucide-react";

export default function Nav() {
    const { isMenuOpen, setIsMenuOpen, scrollToSection } = useLogic();

    const navItems = ["hero", "projects", "about", "skills", "contact"];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 w-full bg-slate-950/70 backdrop-blur-lg border-b border-slate-800/50 z-50"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="w-10 h-10 rounded-full overflow-hidden border border-slate-700"
                    >
                        <img
                            src="/mim.jpeg"
                            alt="User"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                    {/* Desktop Menu */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="hidden md:flex gap-8"
                    >
                        {navItems.map((item, idx) => (
                            <motion.button
                                key={item}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + idx * 0.1 }}
                                onClick={() => scrollToSection(item)}
                                className="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors capitalize"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {item}
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* Mobile Menu Trigger */}
                    <motion.button
                        className="md:hidden text-slate-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </motion.button>
                </div>

                {/* Mobile Slide Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="md:hidden overflow-hidden pb-4 space-y-1"
                        >
                            {navItems.map((item, idx) => (
                                <motion.button
                                    key={item}
                                    onClick={() => {
                                        scrollToSection(item);
                                        setIsMenuOpen(false);
                                    }}
                                    className="block w-full text-left px-4 py-2 text-sm text-slate-300 hover:text-blue-400 hover:bg-slate-900/60 rounded capitalize"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ delay: idx * 0.06 }}
                                    whileHover={{ x: 10 }}
                                >
                                    {item}
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
}
