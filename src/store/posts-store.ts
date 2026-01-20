import { create } from "zustand";
import { Post } from "../services/posts-service";

type PostsState = {
  posts: Post[];
  isLoading: boolean;
  error: string | null;
};

type PostsActions = {
  setPosts: (posts: Post[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  addPost: (post: Post) => void;
  updatePost: (post: Post) => void;
  removePost: (id: number) => void;
};

export const usePostsStore = create<PostsState & PostsActions>((set) => ({
  posts: [],
  isLoading: false,
  error: null,
  setPosts: (posts) => set({ posts }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  addPost: (post) =>
    set((state) => ({
      posts: [post, ...state.posts],
    })),
  updatePost: (post) =>
    set((state) => ({
      posts: state.posts.map((item) => (item.id === post.id ? post : item)),
    })),
  removePost: (id) =>
    set((state) => ({
      posts: state.posts.filter((post) => post.id !== id),
    })),
}));

