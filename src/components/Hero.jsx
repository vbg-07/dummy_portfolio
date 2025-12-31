import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import MagneticButton from './MagneticButton';
import { Copy } from 'lucide-react';

export default function Hero() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const copyEmail = () => {
        navigator.clipboard.writeText('your.email@example.com');
        alert('Email copied to clipboard!');
    };

    return (
        <section ref={ref} className="min-h-screen flex flex-col justify-center items-center text-center px-4">
            <motion.h1
                className="text-6xl md:text-8xl font-bold tracking-tighter mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                Digital Craftsman.
                <br />
                Building the Future.
            </motion.h1>

            <motion.p
                className="text-lg md:text-xl text-neutral-400 mb-12 max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
                I create minimalist, high-performance digital experiences with focus on motion and interaction.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
                <MagneticButton onClick={copyEmail} className="bg-neutral-800 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-neutral-700 transition-colors">
                    <Copy size={18} />
                    <span>Copy Email</span>
                </MagneticButton>
            </motion.div>
        </section>
    );
}
