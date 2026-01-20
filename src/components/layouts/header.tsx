import { ExternalLink } from "lucide-react";
import HeaderAuth from "./header-auth";
import Logo from "./logo";

const Header = () => {
  return (
    <header className="w-full">
      <div className="flex justify-between items-center dark:bg-slate-900 px-4 py-3 border-slate-200 dark:border-slate-800 border-b">
        <Logo />

        <nav className="flex items-center gap-6 font-medium text-slate-600 dark:text-slate-300 text-xs">
          <div className="hidden md:flex items-center gap-6">
            <a target="_blank" href="https://linkedin.com/in/ujen5173">
              <button
                type="button"
                className="flex items-center gap-2 cursor-pointer hover:text-slate-900 hover:underline dark:hover:text-blue-400"
              >
                LinkedIn
                <ExternalLink size={14} />
              </button>
            </a>
            <a target="_blank" rel="noopener noreferrer" href="https://ujenbasi.vercel.app">
              <button
                type="button"
                className="flex items-center gap-2 cursor-pointer hover:text-slate-900 hover:underline dark:hover:text-blue-400"
              >
                Portfolio

                <ExternalLink size={14} />
              </button>
            </a>
            <a target="_blank" rel="noopener noreferrer" href="https://github.com/ujen5173">
              <button
                type="button"
                className="flex items-center gap-2 cursor-pointer hover:text-slate-900 hover:underline dark:hover:text-blue-400"
              >
                Github
                <ExternalLink size={14} />
              </button>
            </a>
          </div>
          <HeaderAuth />
        </nav>
      </div >
    </header >
  );
};

export default Header;
