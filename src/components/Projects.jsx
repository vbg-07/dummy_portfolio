import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
    {
        title: 'Project Alpha',
        category: 'Design Engineering',
        image: 'https://placehold.co/600x400/1a1a1a/444444?text=Alpha',
    },
    {
        title: 'Neon Horizon',
        category: 'Web Development',
        image: 'https://placehold.co/600x400/1a1a1a/444444?text=Neon',
    },
    {
        title: 'Quantum Leap',
        category: 'Product Design',
        image: 'https://placehold.co/600x400/1a1a1a/444444?text=Quantum',
    },
    {
        title: 'Echo Valley',
        category: 'Identity',
        image: 'https://placehold.co/600x400/1a1a1a/444444?text=Echo',
    },
];

const ProjectCard = ({ project, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.div
            ref={ref}
            className="group relative cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="overflow-hidden rounded-lg bg-neutral-900 mb-4 aspect-4/3">
                <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            <div className="flex justify-between items-baseline">
                <h3 className="text-xl font-medium">{project.title}</h3>
                <span className="text-sm text-neutral-500">{project.category}</span>
            </div>
        </motion.div>
    )
}

export default function Projects() {
    return (
        <section className="py-24 px-4 max-w-7xl mx-auto">
            <div className="mb-16">
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">Selected Work</h2>
                <div className="h-px w-full bg-neutral-800"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>
        </section>
    );
}
