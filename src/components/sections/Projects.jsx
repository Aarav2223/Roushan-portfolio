
export const Projects = () => {
    return (
        <section id="projects" className="min-h-screen flex items-center justify-center py-20">
            
            
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                    Featured Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* E-commerce Project */}
                    <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                        <h3 className="text-xl font-bold mb-2">E-commerce</h3>
                        <p className="text-gray-400 mb-4">
                            Built a fully functional e-commerce web application. Key features include user authentication with JWT, dynamic product listings, shopping cart management, secure payment integration, and an admin dashboard for inventory and sales tracking.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["React", "Node.js", "AWS", "MongoDB"].map((tech, key) => (
                                <span
                                    key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center">
                            <a
                                href="https://github.com/Aarav2223/E-commerce"
                                className="text-blue-400 hover:text-blue-300 transition-colors"
                            >
                                View Project →
                            </a>
                        </div>
                    </div>

                    {/* SquadSyncer Project */}
                    <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                        <h3 className="text-xl font-bold mb-2">SquadSyncer</h3>
                        <p className="text-gray-400 mb-4">
                            Squad Syncer is a team collaboration app built using the MERN stack. It allows teams to manage tasks efficiently, communicate in real-time, and track project activities.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["React", "Node.js", "AWS", "MongoDB"].map((tech, key) => (
                                <span
                                    key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex justify-between items-center">
                            <a
                                href="https://github.com/Aarav2223/Squad-Syncer"
                                className="text-blue-400 hover:text-blue-300 transition-colors"
                            >
                                View Project →
                            </a>
                        </div>
                    </div>

                </div>
            </div>
            
        </section>
    );
};
