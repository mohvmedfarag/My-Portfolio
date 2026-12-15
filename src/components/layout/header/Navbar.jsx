import Logo from "./Logo";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import ResumeButton from "./ResumeButton";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-lg pt-3">
            <div className="container-portfolio flex items-center justify-between py-2">

                {/* Logo */}
                <Logo />

                {/* Desktop Navigation */}
                <div className="hidden md:block">
                    <NavLinks />
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <ResumeButton />
                    <MobileMenu />
                </div>

            </div>
        </header>
    );
}

export default Navbar