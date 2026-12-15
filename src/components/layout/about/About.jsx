
import {
    BriefcaseBusiness,
    Code2,
    Lightbulb,
} from "lucide-react";

const aboutHighlights = [
    {
        icon: BriefcaseBusiness,
        title: "Experience",
        value: "1.5+ Years",
        description: "Building backend systems and business applications.",
    },
    {
        icon: Code2,
        title: "Specialization",
        value: "Backend Development",
        description: "Laravel, RESTful APIs, Redis, MySQL and more.",
    },
    {
        icon: Lightbulb,
        title: "Mindset",
        value: "Problem Solver",
        description: "Building reliable, scalable and efficient solutions.",
    },
];

const About = () => {
    return (
        <section
            id="about"
            className="container-portfolio py-20 md:py-28"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                {/* About Content */}
                <div>
                    <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-3">
                        Get to know me
                    </p>

                    <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight">
                        About <span className="text-primary">Me.</span>
                    </h2>

                    <p className="mt-8 text-base leading-8 text-muted-foreground">
                        I'm a Backend Developer with 1.5+ years of experience
                        building Laravel-based RESTful APIs, real-time systems,
                        and business applications.
                    </p>

                    <p className="mt-5 text-base leading-8 text-muted-foreground">
                        I specialize in designing scalable backend architectures,
                        developing secure authentication and RBAC authorization
                        systems, and optimizing application performance using
                        Redis caching, queue systems, and MySQL indexing strategies.
                    </p>

                    <p className="mt-5 text-base leading-8 text-muted-foreground">
                        Beyond writing code, I enjoy solving complex problems,
                        improving system efficiency, and building reliable
                        solutions that deliver real value. I'm also continuously
                        expanding my skills across modern technologies, with
                        familiarity in Docker, Linux environments, and CLI workflows.
                    </p>
                </div>

                {/* About Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    {aboutHighlights.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className={`group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 ${
                                    index === 0 ? "sm:col-span-2" : ""
                                }`}
                            >
                                <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 text-primary mb-5">
                                    <Icon size={22} />
                                </div>

                                <p className="text-sm text-muted-foreground mb-2">
                                    {item.title}
                                </p>

                                <h3 className="text-xl font-semibold mb-2">
                                    {item.value}
                                </h3>

                                <p className="text-sm leading-6 text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default About;
