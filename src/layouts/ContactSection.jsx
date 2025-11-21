import { AlertCircle, CheckCircle2 } from 'lucide-react';
import useLogic from '../hooks/useLogic';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactSection() {
    const {
        formData,
        formStatus,
        isSubmitting,
        handleFormChange,
        handleSubmit,
    } = useLogic();

    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
                    <p className="text-slate-400">
                        Have a project in mind? Let's talk about it.
                    </p>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >
                    <motion.div whileHover={{ scale: 1.01 }}>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleFormChange}
                            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="Your name"
                        />
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.01 }}>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleFormChange}
                            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="your.email@example.com"
                        />
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.01 }}>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Message
                        </label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleFormChange}
                            rows="5"
                            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                            placeholder="Tell me about your project..."
                        />
                    </motion.div>

                    <AnimatePresence>
                        {formStatus && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className={`p-4 rounded-lg flex gap-3 items-center ${
                                    formStatus.type === 'success'
                                        ? 'bg-green-500/10 border border-green-500/30'
                                        : 'bg-red-500/10 border border-red-500/30'
                                }`}
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 200,
                                    }}
                                >
                                    {formStatus.type === 'success' ? (
                                        <CheckCircle2
                                            size={20}
                                            className="text-green-400"
                                        />
                                    ) : (
                                        <AlertCircle
                                            size={20}
                                            className="text-red-400"
                                        />
                                    )}
                                </motion.div>
                                <p
                                    className={
                                        formStatus.type === 'success'
                                            ? 'text-green-400'
                                            : 'text-red-400'
                                    }
                                >
                                    {formStatus.message}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-8 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white rounded-lg font-medium transition-colors cursor-pointer"
                    >
                        {isSubmitting ? (
                            <motion.span
                                animate={{ opacity: [1, 0.5, 1] }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                }}
                            >
                                Sending...
                            </motion.span>
                        ) : (
                            'Send Message'
                        )}
                    </motion.button>
                </motion.form>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-8 text-center"
                >
                    <p className="text-slate-400 mb-4">
                        Or reach out directly:
                    </p>
                    <motion.a
                        href="mailto:your.email@example.com"
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                        whileHover={{ scale: 1.05 }}
                    >
                        mimm68584@gmail.com
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
