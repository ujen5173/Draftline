"use client";

import { useCallback } from "react";
import { postsService } from "../services/posts-service";
import { usePostsStore } from "../store/posts-store";

export const usePosts = () => {
  const {
    posts,
    isLoading,
    error,
    setPosts,
    setLoading,
    setError,
    addPost,
    updatePost,
    removePost,
  } = usePostsStore();

  const fetchPosts = useCallback(
    async (limit?: number) => {
      setError(null);
      setLoading(true);

      try {
        const data = await postsService.fetchPosts(limit);
        setPosts(data);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to fetch posts. Please try again.";
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [setError, setLoading, setPosts],
  );

  const createPost = useCallback(
    async (input: { title: string; body: string }) => {
      const optimisticId = -Date.now();
      addPost({ id: optimisticId, title: input.title, body: input.body });

      try {
        const created = await postsService.createPost(input);
        removePost(optimisticId);
        addPost({
          id: created.id || Math.floor(Math.random() * 100000),
          title: input.title,
          body: input.body,
        });
      } catch (err) {
        removePost(optimisticId);
        const message =
          err instanceof Error
            ? err.message
            : "Unable to create post. Please try again.";
        setError(message);
        throw err;
      }
    },
    [addPost, removePost, setError],
  );

  const editPost = useCallback(
    async (input: { id: number; title: string; body: string }) => {
      const previous = posts.find((post) => post.id === input.id);
      updatePost({ id: input.id, title: input.title, body: input.body });

      try {
        await postsService.updatePost(input);
      } catch (err) {
        if (previous) updatePost(previous);
        const message =
          err instanceof Error
            ? err.message
            : "Unable to update post. Please try again.";
        setError(message);
        throw err;
      }
    },
    [posts, setError, updatePost],
  );

  const deletePost = useCallback(
    async (id: number) => {
      const previous = posts;
      removePost(id);

      try {
        await postsService.deletePost(id);
      } catch (err) {
        setPosts(previous);
        const message =
          err instanceof Error
            ? err.message
            : "Unable to delete post. Please try again.";
        setError(message);
        throw err;
      }
    },
    [posts, removePost, setError, setPosts],
  );

  return {
    posts,
    isLoading,
    error,
    fetchPosts,
    createPost,
    editPost,
    deletePost,
  };
};

