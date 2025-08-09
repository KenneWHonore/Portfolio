import { RevealOnScroll } from '../RevealOnScroll'

export const About = () => {

    const frontendSkills = [
        "React",
        "React Native",
        "Typscript",
        "TailwindCss",
        "Wordpress",
        "Figma",
    ];

    const backendSkills = [
        "Node.js",
        "python",
        "ASP NET CORE",
        "Mysql/sql",
        "Wordpress"
    ];
    return <section
        id="about"
        className="min-h-screen flex items-center justify-center py-20"
    >
        <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center"
                >
                    {""}
                    About Me
                </h2>

                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="text-gray-300 mb-6">
                        Passionate about front-end development, l specialize in building sleek and high-performance application with JS. Focused on intuitive design
                        and seamless interactions, l strive to create user experiences that feel natural and engaging. Always eager to learn and innovate, l push the limits of what's
                        possible in web and mobile developpement...
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Frontend tech</h3>
                            <div className="flex flex-wrap gap-4">
                                {frontendSkills.map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                hover: shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                ">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Backend tech</h3>
                            <div className="flex flex-wrap gap-4">
                                {backendSkills.map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                hover: shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                ">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4"> Formations</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>
                                <strong>
                                    Application developer concept
                                </strong>
                                - Institut National Supérieur des Technologies Avancées (2024-2025)
                            </li>
                            <li>
                                <strong>
                                    College diploma in Proamming and mobile application
                                </strong>
                                - Institut Universitaire de la Côte (2022-2024)
                            </li>
                            <li>
                                <strong>
                                    General Scientific Baccalaureate
                                </strong>
                                - Lycee classique (2021-2022)
                            </li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4">  Work Experience</h3>
                        <div className="space-y-4 text-gray-300">
                            <div>
                                <h4 className="font-semibold">Software developer at Media Press Africa (june 2024 - january 2025)</h4>
                                <p>responsible for designing, creating and optimizing user interfaces for mobile applications, aiming to deliver
                                    an outstanding user experience and integrate RESTful APIs.
                                </p>
                            </div>

                            <div>
                                <h4 className="font-semibold">Front-End developer at Tec Alpha (july 2023 - febuary 2024)</h4>
                                <p>responsible for designing, creating and optimizing user interfaces for mobile applications dedicated to financial management.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </RevealOnScroll>
    </section>;
}