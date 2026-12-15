import { useTheme } from "@/context/ThemeContext";


const ThemeToggle = () => {

    const { theme, toggleTheme } = useTheme();

    const nextTheme = theme === "dark" ? "light" : "dark";

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            className="
        flex items-center justify-center
        w-10 h-10
        rounded-full
        text-black dark:text-white
        hover:bg-muted
        transition-colors duration-200
        cursor-pointer
      "
        >
            <img
    src="/icons/moon.svg"
    alt=""
    aria-hidden="true"
    className="w-6 h-6 object-contain dark:invert"
/>
        </button>
    );
}

export default ThemeToggle