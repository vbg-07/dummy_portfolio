import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <footer className="py-12 px-4 border-t border-neutral-900">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-neutral-500 text-sm">
                    © 2024 Portfolio. All rights reserved.
                </div>

                <div className="flex gap-8">
                    <a href="#" className="text-neutral-400 hover:text-white transition-colors" data-hover="true">Twitter</a>
                    <a href="#" className="text-neutral-400 hover:text-white transition-colors" data-hover="true">LinkedIn</a>
                    <a href="#" className="text-neutral-400 hover:text-white transition-colors" data-hover="true">Email</a>
                </div>
            </div>
        </footer>
    );
}
