import { skills } from "../db/data";
import { scaleIn, staggerContainer } from "../motionStyles/motionStyles";
import { motion } from 'framer-motion';

export default function SkillsSection() {
    return (
        <section
            id="skills"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900"
        >
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">Tech Stack</h2>
                    <p className="text-slate-400">
                        Frontend developer crafting responsive and interactive web experiences using modern technologies like React.js and Tailwind CSS.
                    </p>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {skills.map((skillGroup, idx) => (
                        <motion.div
                            key={idx}
                            variants={scaleIn}
                            whileHover={{ y: -10 }}
                            className="p-6 bg-slate-800 rounded-lg border border-slate-700"
                        >
                            <h3 className="text-lg font-semibold mb-4 text-blue-400">
                                {skillGroup.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skillGroup.items.map((skill, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        whileHover={{
                                            scale: 1.1,
                                            backgroundColor: 'rgb(51, 65, 85)',
                                        }}
                                        className="px-4 py-2 bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-colors cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
