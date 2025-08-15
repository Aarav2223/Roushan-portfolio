
export const About = () => {
    const frontendSkills = ["React", "TypeScript", "TailwindCSS", "JavaScript (ES6+)"];
    const backendSkills = ["Node.js", "Python", "Java", "AWS", "MongoDB"];

    return (
        <section id="about" className="min-h-screen flex items-center justify-center py-20">
        
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                    About me
                </h2>
                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="text-gray-300 mb-6">
                        Passionate software developer who loves building user-focused web and mobile applications using modern technologies. Always eager to meet new people, explore techie things, and turn ideas into real-world solutions.
                    </p>

                    {/* Skills Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Frontend Skills */}
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Frontend</h3>
                            <div className="flex flex-wrap gap-2">
                                {frontendSkills.map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Backend Skills */}
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Backend</h3>
                            <div className="flex flex-wrap gap-2">
                                {backendSkills.map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
                                <h3 className="text-xl font-bold mb-4">🏫 Education</h3>
                                <ul className="list-disc list-inside text-grey-300 space-y-2">
                                    <li>
                                        <strong>MCA</strong> -SRM INSTITUTE (2024-2026)
                                    </li>
                                    <li>
                                        <strong> BCA</strong>-BIT MESRA (2021-2024)
                                    </li>
                                </ul>
                                </div>
                                <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
                                <h3 className="text-xl font-bold mb-4">👜 Work Exprience</h3>
                                <div className="space-y-4 text-gray-300">
                                    <div>
                                        <h4 className="font-semibold">Web developer Intern at informatics(05/2024-07/2024)</h4>
                                        <p>Developed and maintained web applications for the institute.
                                        </p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Web developer Intern atCoalfields Limited, Ranchi, Jharkhand (07/2023-08/2023)</h4>
                                        <p>
                                        Developed user-friendly web applications with enhanced UI/UX.

Optimized front-end components for improved performance.
                                        </p>
                                    </div>

                                </div>
                                </div>
                    </div>
                </div>
            </div>
            
        </section>
    );
};
