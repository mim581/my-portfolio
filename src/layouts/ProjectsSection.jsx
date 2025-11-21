import { motion, AnimatePresence } from 'framer-motion';
import { scaleIn, staggerContainer } from '../motionStyles/motionStyles';
import { projects } from '../db/data';
import { ExternalLink } from 'lucide-react';

export default function ProjectsSection() {
    return (
        <section
            id="projects"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900"
        >
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">
                        Featured Projects
                    </h2>
                    <p className="text-slate-400">
                        Showcasing my latest work and technical expertise
                    </p>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {projects.map((project, idx) => (
                        <motion.a
                            href={project.href}
                            target="_blank"
                            key={idx}
                            variants={scaleIn}
                            whileHover={{ y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="group overflow-hidden rounded-lg border border-slate-700 hover:border-slate-600 transition-all hover:shadow-lg hover:shadow-blue-500/10"
                        >
                            <div className="relative h-48 overflow-hidden bg-slate-800">
                                <motion.img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"
                                    initial={{ opacity: 0 }}
                                    whileHover={{ opacity: 1 }}
                                />
                            </div>

                            <div className="p-6 ">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-semibold">
                                        {project.title}
                                    </h3>
                                    <motion.div whileHover={{ rotate: 45 }}>
                                        <ExternalLink
                                            size={20}
                                            className="text-slate-500 group-hover:text-blue-400 transition-colors"
                                        />
                                    </motion.div>
                                </div>

                                <p className="text-slate-400 mb-4">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, i) => (
                                        <motion.span
                                            key={i}
                                            initial={{
                                                opacity: 0,
                                                scale: 0.8,
                                            }}
                                            whileInView={{
                                                opacity: 1,
                                                scale: 1,
                                            }}
                                            transition={{ delay: i * 0.05 }}
                                            whileHover={{ scale: 1.1 }}
                                            className="px-3 py-1 text-sm bg-slate-700 text-slate-300 rounded-full"
                                        >
                                            {tag}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
