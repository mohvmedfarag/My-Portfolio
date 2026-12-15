
import { Terminal, Code2, Circle } from "lucide-react";

const DeveloperVisual = () => {
    return (
        <div className="w-full max-w-xl mx-auto">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">

                {/* Editor Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                    <div className="flex items-center gap-2">
                        <Circle size={11} className="fill-red-500 text-red-500" />
                        <Circle size={11} className="fill-yellow-500 text-yellow-500" />
                        <Circle size={11} className="fill-green-500 text-green-500" />
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground text-xs">
                        <Code2 size={14} />
                        <span>developer.js</span>
                    </div>

                    <div className="w-10" />
                </div>

                {/* Code Editor */}
                <div className="p-5 sm:p-7 font-mono text-xs sm:text-sm leading-8 overflow-x-auto">
                    <div className="flex gap-5">
                        <div className="flex flex-col text-muted-foreground/50 text-right select-none">
                            {Array.from({ length: 11 }, (_, i) => (
                                <span key={i}>{i + 1}</span>
                            ))}
                        </div>

                        <div className="whitespace-nowrap">
                            <p>
                                <span className="text-purple-500">const</span>{" "}
                                <span className="text-primary">developer</span>{" "}
                                = {"{"}
                            </p>

                            <p className="pl-5">
                                <span className="text-primary">name</span>:{" "}
                                <span className="text-green-600 dark:text-green-400">
                                    "Mohamed Farag"
                                </span>,
                            </p>

                            <p className="pl-5">
                                <span className="text-primary">role</span>:{" "}
                                <span className="text-green-600 dark:text-green-400">
                                    "Full Stack Developer"
                                </span>,
                            </p>

                            <p className="pl-5">
                                <span className="text-primary">skills</span>: [
                            </p>

                            <p className="pl-10 text-green-600 dark:text-green-400">
                                "Laravel",
                            </p>
                            <p className="pl-10 text-green-600 dark:text-green-400">
                                "React",
                            </p>
                            <p className="pl-10 text-green-600 dark:text-green-400">
                                "JavaScript",
                            </p>

                            <p className="pl-5">],</p>

                            <p className="pl-5">
                                <span className="text-primary">passion</span>:{" "}
                                <span className="text-green-600 dark:text-green-400">
                                    "Building great things"
                                </span>
                            </p>

                            <p>{"};"}</p>
                            <p className="pt-2">
                                <span className="text-purple-500">export</span>{" "}
                                <span className="text-purple-500">default</span>{" "}
                                developer;
                            </p>
                        </div>
                    </div>
                </div>

                {/* Terminal */}
                <div className="border-t border-border">
                    <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
                        <Terminal size={15} className="text-primary" />
                        <span className="text-xs font-medium text-muted-foreground">
                            TERMINAL
                        </span>
                    </div>

                    <div className="p-5 font-mono text-xs sm:text-sm space-y-2">
                        <p className="text-muted-foreground">
                            <span className="text-primary">➜</span> portfolio
                            <span className="text-primary"> npm run dev</span>
                        </p>

                        <p className="text-green-600 dark:text-green-400">
                            ✓ Starting development server...
                        </p>

                        <p className="text-muted-foreground">
                            ✓ Ready to build something amazing.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Label */}
            <p className="mt-4 text-center text-xs text-muted-foreground tracking-widest uppercase">
                Turning ideas into digital experiences
            </p>
        </div>
    );
};

export default DeveloperVisual;
