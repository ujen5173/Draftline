"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Post, postsService } from "../../services/posts-service";
import PostFooter from "./post-footer";

const PostSkeleton = () => (
  <div className="p-6 animate-pulse">
    <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-3" />
    <div className="space-y-2">
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full" />
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
    </div>
    <div className="mt-4 flex items-center gap-2">
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-16" />
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20" />
    </div>
  </div>
);

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    void (async () => {
      setError(null);
      setIsLoading(true);
      try {
        const data = await postsService.fetchPosts(12);
        setPosts(data);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to fetch posts. Please try again.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (date: Date) => {
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <div className="flex-1 mx-auto px-4 py-16 max-w-4xl w-full border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="mb-12 text-center px-4">
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
            Search blogs across the web
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
            Discover stories, insights, and ideas from our collection
          </p>
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-slate-400 dark:focus:border-slate-500 transition-colors"
            />
          </div>
        </div>

        {isLoading && (
          <div className="border-t border-slate-200 dark:border-slate-800">
            <div className="grid md:grid-cols-2">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`border-b border-slate-200 dark:border-slate-800 ${i % 2 === 1 ? "md:border-l" : ""
                    }`}
                >
                  <PostSkeleton />
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="py-8 text-center text-rose-600 dark:text-rose-400 text-sm border-t border-slate-200 dark:border-slate-800">
            {error}
          </div>
        )}

        {!isLoading && !error && filteredPosts.length === 0 && (
          <div className="py-12 text-center border-t border-slate-200 dark:border-slate-800">
            <p className="font-medium text-slate-800 dark:text-slate-100">
              {searchQuery ? "No posts match your search." : "No posts found."}
            </p>
            <p className="mt-1 text-slate-500 dark:text-slate-400 text-sm">
              {searchQuery ? "Try a different search term." : "Check back later for updates."}
            </p>
          </div>
        )}

        {!isLoading && !error && filteredPosts.length > 0 && (
          <div className="border-t border-slate-200 dark:border-slate-800">
            <div className="grid md:grid-cols-2">
              {filteredPosts.map((post, index) => {
                const isOdd = index % 2 === 1;

                return (
                  <article
                    key={post.id}
                    className={`group cursor-pointer p-6 border-b border-slate-200 dark:border-slate-800 ${isOdd ? "md:border-l" : ""
                      } hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors`}
                  >
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-base leading-snug group-hover:underline">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-2">
                      {post.body}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                      <span className="font-medium text-slate-600 dark:text-slate-300">
                        Draftline
                      </span>
                      <span>•</span>
                      <span>{formatDate(new Date())}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <PostFooter />
    </div>
  );
};

export default Posts;
