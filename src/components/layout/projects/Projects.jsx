
import { motion } from "framer-motion";
import {
    ArrowUpRight,
} from "lucide-react";

const projects = [
    {
        id: "estbn",
        number: "01",
        name: "ESTBN",
        category: "Automotive Services Platform",
        description:
            "An automotive services platform designed to simplify car ownership and vehicle maintenance. Users can manage their vehicles, explore services, request doorstep maintenance, track orders, manage reservations and payments, and receive maintenance reminders.",
        features: [
            "Vehicle Management",
            "Doorstep Services",
            "Service Reservations",
            "Order Tracking",
            "Payments",
            "Maintenance Reminders",
        ],
        technologies: [
            "Laravel",
            "MySQL",
            "Firebase",
            "REST APIs",
        ],
    },
    {
        id: "support",
        number: "02",
        name: "Realtime Customer Support",
        category: "Customer Support System",
        description:
            "A real-time customer support system that connects customers with support agents through live messaging, allowing efficient communication, session management, and customer service operations.",
        features: [
            "Live Messaging",
            "Agent Assignment",
            "Typing Indicators",
            "Session Management",
            "Agent Transfers",
            "Feedback System",
        ],
        technologies: [
            "Laravel",
            "JavaScript",
            "Firebase",
            "MySQL",
            "Bootstrap",
        ],
    },
    {
        id: "news",
        number: "03",
        name: "News Social",
        category: "Social News Web Application",
        description:
            "A social news web application where users can explore news content and interact with a platform featuring user management, real-time notifications, and administrative controls.",
        features: [
            "News Management",
            "User Authentication",
            "Role-Based Access",
            "Real-Time Notifications",
            "Search & Filtering",
        ],
        technologies: [
            "Laravel",
            "Redis",
            "MySQL",
            "Pusher",
            "JavaScript",
        ],
    },
];

const ProjectCard = ({ project }) => {
    return (
        <motion.article
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
        >
            <div className="flex flex-1 flex-col">
                <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.18em] text-primary">
                        PROJECT {project.number}
                    </span>
                </div>

                <p className="mb-2 text-xs font-medium text-muted-foreground">
                    {project.category}
                </p>

                <h3 className="flex items-center gap-2 text-xl font-bold transition-colors group-hover:text-primary">
                    {project.name}
                    <ArrowUpRight
                        size={19}
                        className="text-primary opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                    />
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                </p>

                <div className="mt-5">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Key Features
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {project.features.map((feature) => (
                            <span
                                key={feature}
                                className="rounded-md border border-border bg-secondary/50 px-2.5 py-1.5 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                            >
                                {feature}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-auto pt-5">
                    {project.technologies.length > 0 && (
                        <div className="border-t border-border pt-4">
                            <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                Technologies
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="text-xs font-medium text-primary/80"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </motion.article>
    );
};

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: "easeOut" },
    },
};

const Projects = () => {
    return (
        <section id="projects" className="container-portfolio py-12 md:py-16">
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="mb-8"
            >
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
                    Selected work
                </p>

                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl xl:text-4xl">
                    Featured <span className="text-primary">Projects.</span>
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    A selection of projects I've worked on, focused on
                    solving real-world problems and building useful
                    applications.
                </p>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
                {projects.map((project) => (
                    <motion.div
                        key={project.id}
                        variants={itemVariants}
                        className="h-full"
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Projects;
