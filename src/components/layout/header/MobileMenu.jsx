import { useState } from "react";
import { Menu, X } from "lucide-react";
import NavLinks from "./NavLinks";

const MobileMenu = () => {

    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);


    return (
        <div className="relative md:hidden">
            {/* Hamburger Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted transition-colors"
            >
                {isOpen ? ( <X size={24} /> ) : ( <Menu size={24} /> )}
            </button>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="absolute top-14 right-0 w-64 p-5 bg-card border border-border rounded-xl shadow-lg z-50">
                    <NavLinks orientation="vertical" onLinkClick={closeMenu} />
                </div>
            )}
        </div>
    );
}

export default MobileMenu