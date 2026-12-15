
const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

const NavLinks = ({
    activeSection = "home",
    onLinkClick,
    orientation = "horizontal",
}) => {
    const isVertical = orientation === "vertical";

    return (
        <nav aria-label="Main navigation">
            <ul
                className={`flex items-center ${isVertical
                        ? "flex-col items-stretch gap-2"
                        : "gap-6 lg:gap-8"
                    }`}
            >
                {navLinks.map((link) => {
                    const isActive = activeSection === link.href.slice(1);

                    return (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={onLinkClick}
                                aria-current={isActive ? "location" : undefined}
                                className={`relative block py-2 text-sm font-medium transition-colors duration-200 hover:text-primary ${isActive
                                        ? "text-primary"
                                        : "text-muted-foreground"
                                    }`}
                            >
                                {link.label}

                                {isActive && (
                                    <span
                                        className={`absolute bottom-0 h-0.5 rounded-full bg-primary`}
                                    />
                                )}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

export default NavLinks;
