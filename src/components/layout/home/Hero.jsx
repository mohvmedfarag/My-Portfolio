import DeveloperVisual from "./DeveloperVisual";
import {Minus} from "lucide-react"

const Hero = () => {
    return (
        <section
            id="home"
            className="container-portfolio flex items-center py-16 md:py-24 min-h-[calc(100vh-80px)]"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-14 lg:gap-10 w-full">

                {/* Introduction */}
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

                    <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                        <Minus className="w-5 h-5 shrink-0" />
                        <p className="text-sm sm:text-base font-medium tracking-[0.3em] uppercase">
                            My name is
                        </p>
                    </div>

                    <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight">
                        Mohamed{" "}
                        <span className="text-primary">Farag</span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-muted-foreground">
                        I'm a Full Stack Developer passionate about building
                        modern web applications, creating clean architectures,
                        and turning ideas into practical digital experiences.
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-6 mt-8">

                        <a
                            href="https://linkedin.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-muted-foreground"
                        >
                            <img
                                src="/icons/social/linkedin.svg"
                                alt="LinkedIn"
                                className="w-6 h-6"
                            />
                        </a>

                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-muted-foreground"
                        >
                            <img
                                src="/icons/social/github.svg"
                                alt="GitHub"
                                className="w-6 h-6"
                            />
                        </a>

                        <a
                            href="https://wa.me/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp"
                            className="text-muted-foreground"
                        >
                            <img
                                src="/icons/social/whatsapp.svg"
                                alt="WhatsApp"
                                className="w-6 h-6"
                            />
                        </a>

                        <a
                            href="https://instagram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="text-muted-foreground"
                        >
                            <img
                                src="/icons/social/instagram.svg"
                                alt="Instagram"
                                className="w-6 h-6"
                            />
                        </a>
                    </div>
                </div>

                {/* Developer Visual */}
                <div className="w-full">
                    <DeveloperVisual />
                </div>

            </div>
        </section>
    );
};

export default Hero;
