"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";
import ThemeToggle from "../theme-toggle";

const HeaderAuth = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isInitializing, logout } = useAuth();

  if (isInitializing) {
    return (
      <div className="flex items-center gap-3">
        <div className="bg-slate-200 dark:bg-slate-700 rounded-full w-9 h-9 animate-pulse" />
        <div className="bg-slate-200 dark:bg-slate-700 rounded-md w-16 h-8 animate-pulse" />
        <div className="bg-slate-200 dark:bg-slate-700 rounded-md w-16 h-8 animate-pulse" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Link
          href="/login"
          className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
        >
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <ThemeToggle />
      <Link
        href="/dashboard"
        className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        Dashboard
      </Link>
      <button
        type="button"
        onClick={() => {
          logout();
          const next = encodeURIComponent(pathname ?? "/");
          router.replace(`/login?next=${next}`);
        }}
        className="px-4 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        Logout
      </button>
    </div>
  );
};

export default HeaderAuth;
