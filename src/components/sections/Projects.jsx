import { RevealOnScroll } from '../RevealOnScroll'

export const Projects = () => {
    return <section
        id="projects"
        className="min-h-screen flex items-center justify-center py-20"
    >
        <RevealOnScroll>
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center"
                >
                    {" "}
                    Featured Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                        <h3 className="text-xl font-bold mb-2">
                            Personal portfolios
                        </h3>
                        <p className="text-gray-400 mb-4">
                            My portfolios is a web application build with React, Tailwind CSS and Vite, designed to showcase my skills, experience, and projects.
                            it presents who l am as a front-end developer, highlighting my expertise in modern technologies, UI/UX design, and performance-driven development.
                            The site includes details about my education, professional experience, and personal projects, providing a comprehensive view of my journey in tech.

                        </p>
                        <div className="flex space-x-2 gap-2 mb-4">
                            {["React", "Tailwind CSS", "Vite"].map((tech, key) => (
                                <span
                                    key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                        hover: shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all 
                        ">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex justify-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                            >
                                View Project → </a>
                        </div>
                    </div>

                    <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                        <h3 className="text-xl font-bold mb-2">
                            IBA CHANNEL Mobile application
                        </h3>
                        <p className="text-gray-400 mb-4">
                            IBA Channel is a mobile application developed with React native, designed to provide users with the latest news and
                            videos from the IBA channel. Instead of using a dedicated backend, the app fetches articles and content directly from
                            the channel's website via API clls, ensuring real-time updates and a sealmess user experience.
                        </p>
                        <div className="flex space-x-2 gap-2 mb-4">
                            {["React Native", "Expo"].map((tech, key) => (
                                <span
                                    key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                        hover: shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all 
                        ">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex justify-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                            >
                                View Project → </a>
                        </div>
                    </div>

                    <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                        <h3 className="text-xl font-bold mb-2">
                            FINANCE APP
                        </h3>
                        <p className="text-gray-400 mb-4">
                            we developed the frondend of this mobile application, wich allows users to track and manage their daily expenses easily and intuitively.
                            Users can log their purchases, categorize their expenses, view spending reports for different periods, and receive alerts to within a predefined budget.
                            The interfaces is optimized for smooth experience across different devices, ensuring a responsive design.
                        </p>
                        <div className="flex space-x-2 gap-2 mb-4">
                            {["Flutter"].map((tech, key) => (
                                <span
                                    key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                        hover: shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all 
                        ">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex justify-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                            >
                                View Project → </a>
                        </div>
                    </div>
                </div>
            </div>
        </RevealOnScroll>

    </section>
}