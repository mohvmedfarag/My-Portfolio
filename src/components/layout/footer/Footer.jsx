import { ArrowUp } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="container-portfolio flex flex-col items-center justify-between gap-5 py-6 sm:flex-row">

        <p className="text-xs text-muted-foreground">
          © 2026 Mohamed Farag. All rights reserved.
        </p>

        <p className="text-xs text-muted-foreground">
          Designed & Built with{" "}
          <span className="font-semibold text-primary">React</span>
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/mohvmedfarag"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <FaGithub size={17} />
          </a>

          <a
            href="https://linkedin.com/in/mohamad-farag-4b10b9230/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <FaLinkedin size={17} />
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <FaInstagram size={17} />
          </a>

          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            aria-label="Back to top"
            className="ml-2 flex size-9 items-center justify-center rounded-lg border border-border transition-all hover:border-primary hover:bg-primary hover:text-white"
          >
            <ArrowUp size={17} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
