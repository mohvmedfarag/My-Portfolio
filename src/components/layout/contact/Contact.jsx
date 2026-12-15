import { motion } from "framer-motion";

import {
    ArrowUpRight,
    Mail,
    MessageCircle,
} from "lucide-react";

import {
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

const contactLinks = [
    {
        label: "Email",
        value: "m09farag@gmail.com",
        href: "mailto:m09farag@gmail.com",
        icon: Mail,
    },
    {
        label: "GitHub",
        value: "GitHub Profile",
        href: "https://github.com/mohvmedfarag",
        icon: FaGithub,
    },
    {
        label: "LinkedIn",
        value: "LinkedIn Profile",
        href: "https://linkedin.com/in/mohamad-farag-4b10b9230/",
        icon: FaLinkedin,
    },
    {
        label: "WhatsApp",
        value: "Let's Chat",
        href: "https://wa.me/201115026681",
        icon: MessageCircle,
    },
];

const Contact = () => {
    return (
        <section
            id="contact"
            className="container-portfolio py-16 md:py-20"
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-4xl"
            >
                <div className="mb-10 text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                        Get In Touch
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                        Let's Work{" "}
                        <span className="text-primary">Together.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                        I am open to Laravel Developer and Full-Stack Developer
                        opportunities. If you have a project, role, or question,
                        feel free to get in touch.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {contactLinks.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                target={item.label === "Email" ? undefined : "_blank"}
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.08,
                                }}
                                className="group flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:bg-primary/5"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                        <Icon size={20} />
                                    </div>

                                    <div>
                                        <p className="text-xs text-muted-foreground">
                                            {item.label}
                                        </p>

                                        <p className="mt-1 text-sm font-semibold">
                                            {item.value}
                                        </p>
                                    </div>
                                </div>

                                <ArrowUpRight
                                    size={18}
                                    className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                                />
                            </motion.a>
                        );
                    })}
                </div>

                <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <span className="size-2 rounded-full bg-green-500" />
                    Open to new opportunities
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;