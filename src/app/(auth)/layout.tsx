"use client";

import { ReactNode } from "react";
import Header from "../../components/layouts/header";
import PostFooter from "../../components/layouts/post-footer";

type Props = {
  children: ReactNode;
};

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <main className="flex-1 mx-auto px-4 py-16 max-w-4xl w-full border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center">
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>
      <PostFooter />
    </div>
  );
};

export default AuthLayout;

