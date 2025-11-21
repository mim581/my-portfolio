import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-t border-slate-800 py-8 px-4 sm:px-6 lg:px-8"
        >
            <div className="max-w-7xl mx-auto text-center text-slate-400 text-sm">
                <p>© {new Date().getFullYear()}. All rights reserved.</p>
            </div>
        </motion.footer>
    );
}
