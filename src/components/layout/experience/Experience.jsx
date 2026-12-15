
import { motion } from "framer-motion";
import {
    BriefcaseBusiness,
    CalendarDays,
    MapPin,
    ArrowUpRight,
    Code2,
    TrendingUp,
    ShieldCheck,
    Boxes,
} from "lucide-react";

const achievements = [
    {
        icon: Code2,
        text: (
            <>
                Developed <strong>20+ REST API endpoints</strong> using Laravel
                for web and mobile applications, covering cart, coupon,
                loyalty points, and order-processing workflows.
            </>
        ),
    },
    {
        icon: ShieldCheck,
        text: (
            <>
                Implemented role-based authorization using
                <strong> Spatie Laravel Permission</strong> and multi-guard
                authentication.
            </>
        ),
    },
    {
        icon: TrendingUp,
        text: (
            <>
                Improved API performance by approximately
                <strong> 35%</strong> through MySQL query optimization
                and indexing strategies.
            </>
        ),
    },
    {
        icon: Boxes,
        text: (
            <>
                Improved code maintainability through reusable,
                modular components following MVC and SOLID principles.
            </>
        ),
    },
];

const technologies = [
    "PHP",
    "Laravel",
    "MySQL",
    "Redis",
    "REST APIs",
    "Git",
    "Postman",
    "Spatie Permission",
];

const Experience = () => {
    return (
        <section id="experience" className="container-portfolio py-12 md:py-16">
            {/* Section Heading */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="mb-10"
            >
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
                    My professional journey
                </p>

                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl xl:text-4xl">
                    Work <span className="text-primary">Experience.</span>
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    My professional journey, the challenges I've worked on,
                    and the impact I've made.
                </p>
            </motion.div>

            {/* Experience Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
            >
                {/* Left Column */}
                <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <BriefcaseBusiness size={24} />
                            </div>

                            <div>
                                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    Company
                                </p>

                                <h3 className="text-xl font-bold">
                                    ICN Globe
                                </h3>

                                <p className="mt-1 text-sm text-primary">
                                    Backend Developer
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-3 border-l border-border pl-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CalendarDays size={16} className="text-primary" />
                                <span>June 2025 — Present</span>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin size={16} className="text-primary" />
                                <span>Cairo, Egypt</span>
                            </div>
                        </div>

                        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                            <span className="text-xs font-medium text-primary">
                                Currently Working
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-8">
                    <div className="relative border-l border-border pl-6 sm:pl-8">
                        {/* Timeline Marker */}
                        <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-primary/10" />

                        <div className="mb-7">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                                Professional Experience
                            </p>

                            <h3 className="text-xl font-bold sm:text-2xl">
                                Building Scalable Backend Systems
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                Working on Laravel-based applications,
                                developing reliable backend solutions,
                                and improving application performance
                                through clean architecture and efficient
                                database operations.
                            </p>
                        </div>

                        {/* Achievements */}
                        <div className="space-y-4">
                            {achievements.map((achievement, index) => {
                                const Icon = achievement.icon;

                                return (
                                    <motion.div
                                        key={index}
                                        whileHover={{ x: 5 }}
                                        transition={{ duration: 0.2 }}
                                        className="group flex gap-3 rounded-xl border border-border/70 bg-card/50 p-4 transition-all duration-300 hover:border-primary/40 hover:bg-primary/5"
                                    >
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                                            <Icon size={18} />
                                        </div>

                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {achievement.text}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Technologies */}
                        <div className="mt-7">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Technologies & Tools
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Company Link */}
                        <div className="mt-7">
                            <a
                                href="https://icnglobe.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-all duration-200 hover:gap-3"
                            >
                                Company Website
                                <ArrowUpRight size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Experience;
