import { useTheme } from "@/context/ThemeContext";


const Logo = () => {
    const { theme } = useTheme();

    const logoSrc = theme === "dark"
        ? "/logos/logo-dark.png"
        : "/logos/logo-light.svg";

    return (
        <a href="#home" className="flex items-center shrink-0">

            {/* Logo */}
            <img
                src={logoSrc}
                alt="Mohamed Farag Logo"
                className="w-18 h-12 object-contain"
            />

            {/* Divider */}
            <div className="hidden md:block h-10 w-px bg-black dark:bg-white mr-4" />

            {/* Name & Job Title */}
            <div className="hidden md:flex flex-col gap-1 items-start">
                <h1 className="text-base md:text-lg tracking-wider whitespace-nowrap">
                    <span className="font-normal">MOHAMED</span>
                    <span className="font-bold"> FARAG</span>
                </h1>

                <span className="text-[9px] md:text-[10px] text-muted-foreground tracking-[0.25em] whitespace-nowrap">
                    FULL STACK DEVELOPER
                </span>
            </div>

        </a>
    );
};

export default Logo;
