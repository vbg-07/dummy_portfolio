import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section ref={ref} className="py-24 px-4 max-w-7xl mx-auto bg-neutral-900 rounded-2xl my-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className="text-3xl font-semibold mb-6">About</h2>
                    <p className="text-neutral-400 text-lg leading-relaxed mb-6">
                        I am a designer and developer who cares deeply about user experience. I believe that great design is not just about how it looks, but how it works.
                    </p>
                    <p className="text-neutral-400 text-lg leading-relaxed">
                        With a background in product design and a passion for coding, I bridge the gap between imagination and reality. I specialize in building clean, minimal, and highly interactive web applications.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h3 className="text-xl font-medium mb-6">Experience</h3>
                    <ul className="space-y-8">
                        <li className="flex justify-between border-b border-neutral-800 pb-4">
                            <span>Senior Designer</span>
                            <span className="text-neutral-500">2023 - Present</span>
                        </li>
                        <li className="flex justify-between border-b border-neutral-800 pb-4">
                            <span>Frontend Developer</span>
                            <span className="text-neutral-500">2021 - 2023</span>
                        </li>
                        <li className="flex justify-between border-b border-neutral-800 pb-4">
                            <span>Freelance</span>
                            <span className="text-neutral-500">2019 - 2021</span>
                        </li>
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}
