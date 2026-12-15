import React from 'react'

const ResumeButton = () => {
    return (
        <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3 sm:px-5 py-2 border border-primary text-primary rounded-sm text-xs sm:text-sm font-medium hover:bg-primary hover:text-white transition-colors duration-200 whitespace-nowrap"
        >
            Resume
        </a>
    );
}

export default ResumeButton