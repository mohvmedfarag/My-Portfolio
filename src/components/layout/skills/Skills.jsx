import { motion } from "framer-motion";

import {
    SiPhp,
    SiLaravel,
    SiLivewire,
    SiMysql,
    SiRedis,
    SiFirebase,
    SiJavascript,
    SiReact,
    SiHtml5,
    SiTailwindcss,
    SiBootstrap,
    SiJquery,
    SiGit,
    SiDocker,
    SiLinux,
    SiPostman,
    SiComposer,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

import {
    Code2,
    Database,
    Monitor,
    Wrench,
    Workflow,
    ShieldCheck,
    ListTodo,
    TestTube,
} from "lucide-react";

const skillGroups = [
    {
        id: "backend",
        number: "01",
        title: "Backend Development",
        description: "My primary area of expertise",
        icon: Code2,
        featured: true,
        skills: [
            { name: "PHP", icon: SiPhp },
            { name: "Laravel", icon: SiLaravel },
            { name: "Livewire", icon: SiLivewire },
            { name: "REST APIs", icon: Workflow },
            { name: "Authentication & RBAC", icon: ShieldCheck },
            { name: "Queues", icon: ListTodo },
        ],
    },
    {
        id: "database",
        number: "02",
        title: "Database & Caching",
        icon: Database,
        skills: [
            { name: "MySQL", icon: SiMysql },
            { name: "Redis", icon: SiRedis },
            { name: "Firebase", icon: SiFirebase },
            { name: "SQL", icon: Database },
        ],
    },
    {
        id: "frontend",
        number: "03",
        title: "Frontend Development",
        icon: Monitor,
        skills: [
            { name: "JavaScript", icon: SiJavascript },
            { name: "React", icon: SiReact },
            { name: "HTML5", icon: SiHtml5 },
            { name: "CSS3", icon: FaCss3Alt },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "Bootstrap", icon: SiBootstrap },
            { name: "jQuery", icon: SiJquery },
        ],
    },
    {
        id: "tools",
        number: "04",
        title: "Tools & Engineering Concepts",
        icon: Wrench,
        skills: [
            { name: "Git", icon: SiGit },
            { name: "Docker", icon: SiDocker },
            { name: "Linux", icon: SiLinux },
            { name: "Postman", icon: SiPostman },
            { name: "Composer", icon: SiComposer },
            { name: "CI/CD", icon: Workflow },
            { name: "MVC", icon: Code2 },
            { name: "OOP", icon: Code2 },
            { name: "SOLID", icon: Code2 },
            { name: "Design Patterns", icon: Workflow },
            { name: "Unit Testing", icon: TestTube },
        ],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: "easeOut",
        },
    },
};


const SkillItem = ({ skill }) => {
    const Icon = skill.icon;

    return (
        <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="group flex items-center gap-2 rounded-lg border border-border/70 bg-background/70 px-3 py-2 transition-all duration-200 hover:border-primary/50 hover:bg-primary/5"
        >
            <Icon
                size={18}
                className="shrink-0 text-primary transition-transform duration-200 group-hover:scale-110"
            />

            <span className="text-xs font-medium sm:text-sm whitespace-nowrap">
                {skill.name}
            </span>
        </motion.div>
    );
};

const SkillGroup = ({ group }) => {
    const Icon = group.icon;

    return (
        <motion.div
            variants={itemVariants}
            whileHover={{ y: -3 }}
            className={`group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 ${group.featured
                    ? "lg:col-span-2"
                    : ""
                }`}
        >
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:bg-primary/10" />

            <div className="relative mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon size={19} />
                    </div>

                    <div>
                        <p className="text-[9px] font-semibold tracking-[0.15em] text-primary">
                            {group.number} / SKILLS
                        </p>

                        <h3 className="text-sm font-semibold sm:text-base">
                            {group.title}
                        </h3>
                    </div>
                </div>

                <span className="text-2xl font-bold text-muted-foreground/15">
                    {group.number}
                </span>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative flex flex-wrap gap-2"
            >
                {group.skills.map((skill) => (
                    <SkillItem key={skill.name} skill={skill} />
                ))}
            </motion.div>

            {group.description && (
                <p className="relative mt-3 text-[11px] text-muted-foreground">
                    {group.description}
                </p>
            )}
        </motion.div>
    );
};

const Skills = () => {
    return (
        <section
            id="skills"
            className="container-portfolio py-12 md:py-16"
        >
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="mb-7 flex items-end justify-between gap-4"
            >
                <div>
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
                        What I work with
                    </p>

                    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl xl:text-4xl">
                        Technical <span className="text-primary">Skills.</span>
                    </h2>

                    <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                        Technologies and tools I use to build reliable,
                        scalable, and efficient applications.
                    </p>
                </div>

                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-primary sm:flex">
                    <Code2 size={22} />
                </div>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="grid grid-cols-1 gap-3 lg:grid-cols-2"
            >
                {skillGroups.map((group) => (
                    <SkillGroup key={group.id} group={group} />
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;

