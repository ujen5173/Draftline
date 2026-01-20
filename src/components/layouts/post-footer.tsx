const PostFooter = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-4xl px-4 py-8 border-x border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            <span className="font-medium text-slate-900 dark:text-slate-100">Draftline</span>
            {" "}— Blogging platform built for technical assesment <a href="https://www.vynspirelabs.ai/" className="text-blue-600 underline dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors" target="_blank" rel="noopener noreferrer">@Vynspire</a>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
              About
            </a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
              Contact
            </a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
              RSS
            </a>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} Draftline. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default PostFooter;