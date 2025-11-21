import { fadeInUp, staggerContainer } from "../motionStyles/motionStyles";
import { motion } from 'framer-motion';

export default function AboutSection() {
    return (
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-4xl font-bold mb-4">About Me</h2>
                    <p className="text-slate-400">
                        Hi, I'm Mst. Rabeya Akter mim — a passionate frontend developer
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-4 text-slate-300"
                    >
                        <p>
                            I'm a frontend developer focused on building beautiful, responsive, and interactive web applications. I specialize in React.js, Tailwind CSS, and modern frontend technologies to create seamless user experiences.
                        </p>
                        <p>
                            I love turning design concepts into high-quality code, optimizing performance, and keeping up with the latest trends in frontend development. Collaboration and continuous learning are key parts of my workflow.
                        </p>
                        <p>
                            When I'm not coding, I enjoy exploring new UI/UX ideas, experimenting with creative web components, or contributing to open-source frontend projects.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-slate-800 rounded-lg p-8 border border-slate-700"
                    >
                        <h3 className="text-lg font-semibold mb-6">
                            Quick Facts
                        </h3>
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-4 text-slate-300"
                        >
                            {[
                                {
                                    label: 'Name',
                                    value: 'Mst. Rabeya Akter mim',
                                },
                                {
                                    label: 'Role',
                                    value: 'Frontend Developer',
                                },
                                {
                                    label: 'Tech Stack',
                                    value: 'React.js, Tailwind CSS, JavaScript, HTML, CSS',
                                },
                                {
                                    label: 'Location',
                                    value: 'Remote / Worldwide',
                                },
                                {
                                    label: 'Specialization',
                                    value: 'Responsive UI, Interactive Web Apps',
                                },
                            ].map((fact, idx) => (
                                <motion.div key={idx} variants={fadeInUp}>
                                    <p className="font-medium text-slate-100">
                                        {fact.label}
                                    </p>
                                    <p className="text-sm">{fact.value}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
