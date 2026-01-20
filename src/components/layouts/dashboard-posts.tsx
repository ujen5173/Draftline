import Link from "next/link";

type DashboardPostsProps = {
  rows: any[];
  isDeletingId: number | null;
  setIsDeletingId: (id: number | null) => void;
  deletePost: (id: number) => Promise<void>;
};

const DashboardPosts: React.FC<DashboardPostsProps> = ({
  rows,
  isDeletingId,
  setIsDeletingId,
  deletePost,
}) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {rows.map((post) => (
          <div
            key={post.id}
            className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {post.title}
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                {post.body}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href={`/dashboard/posts/${post.id}/edit`}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Edit
              </Link>
              <button
                type="button"
                onClick={async () => {
                  setIsDeletingId(post.id);
                  try {
                    await deletePost(post.id);
                  } finally {
                    setIsDeletingId(null);
                  }
                }}
                disabled={isDeletingId === post.id}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:hover:bg-rose-950"
              >
                {isDeletingId === post.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DashboardPosts;