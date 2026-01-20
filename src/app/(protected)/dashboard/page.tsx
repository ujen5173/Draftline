"use client";

import DashboardPosts from "@/src/components/layouts/dashboard-posts";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePosts } from "../../../hooks/usePosts";

const DashboardPage = () => {
  const { posts, isLoading, error, fetchPosts, deletePost } = usePosts();
  const [isDeletingId, setIsDeletingId] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!posts.length) void fetchPosts(12);
  }, [fetchPosts, posts.length]);

  const hasPosts = posts.length > 0;

  const rows = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return posts.slice(0, 12);

    return posts
      .filter(
        (post) =>
          post.title.toLowerCase().includes(trimmed) ||
          post.body.toLowerCase().includes(trimmed),
      )
      .slice(0, 12);
  }, [posts, query]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Dashboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Manage your posts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            placeholder="Search posts"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="hidden w-52 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs outline-none ring-0 transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 sm:block"
          />
          <Link
            href="/dashboard/posts/new"
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            New post
          </Link>
        </div>
      </div>

      {isLoading && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          Loading posts...
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950">
          {error}
        </div>
      )}

      {!isLoading && !error && !hasPosts && (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
            No posts yet.
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Create your first post to get started.
          </p>
        </div>
      )}

      {!isLoading && hasPosts && (
        <DashboardPosts
          rows={rows}
          isDeletingId={isDeletingId}
          setIsDeletingId={setIsDeletingId}
          deletePost={deletePost}
        />
      )}
    </div>
  );
};

export default DashboardPage;

