"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { usePosts } from "../../../../../../hooks/usePosts";
import { postsService } from "../../../../../../services/posts-service";

const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  body: z.string().min(10, "Body must be at least 10 characters."),
});

type Props = {
  params: Promise<{ id: string }>;
};

const EditPostPage = ({ params }: Props) => {
  const router = useRouter();
  const { posts, editPost, error } = usePosts();
  const [id, setId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    void (async () => {
      const { id: raw } = await params;
      const parsed = Number(raw);
      setId(parsed);

      const existing = posts.find((post) => post.id === parsed);
      if (existing) {
        setTitle(existing.title);
        setBody(existing.body);
        setIsLoading(false);
        return;
      }

      try {
        const fetched = await postsService.fetchPost(parsed);
        setTitle(fetched.title);
        setBody(fetched.body);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to load post. Please try again.";
        setLocalError(message);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [params, posts]);

  const combinedError = useMemo(() => localError ?? error, [error, localError]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!id) return;

    setFieldErrors({});
    setIsSaving(true);
    try {
      const parsed = formSchema.parse({ title, body });
      await editPost({ id, ...parsed });
      router.replace("/dashboard");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
        Loading post...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Edit post
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Update your post content.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          Back
        </Link>
      </div>

      {combinedError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950">
          {combinedError}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-800 dark:text-slate-100">
              Title
            </label>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              className="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950"
            />
            {fieldErrors.title && (
              <p className="text-xs text-rose-600">{fieldErrors.title}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-800 dark:text-slate-100">
              Body
            </label>
            <textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              required
              rows={8}
              className="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950"
            />
            {fieldErrors.body && (
              <p className="text-xs text-rose-600">{fieldErrors.body}</p>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <Link
            href="/dashboard"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditPostPage;

