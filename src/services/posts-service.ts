import axios from "axios";
import { API_ENDPOINT } from "../helpers/constants";

export type Post = {
  id: number;
  userId?: number;
  title: string;
  body: string;
};

export type CreatePostInput = {
  title: string;
  body: string;
};

export type UpdatePostInput = {
  id: number;
  title: string;
  body: string;
};

export async function fetchPosts(limit = 12): Promise<Post[]> {
  const { data } = await axios.get<Post[]>(
    `${API_ENDPOINT}posts?_limit=${limit}`,
  );
  return data;
}

export async function fetchPost(id: number): Promise<Post> {
  const { data } = await axios.get<Post>(`${API_ENDPOINT}posts/${id}`);
  return data;
}

export async function createPost(input: CreatePostInput): Promise<Post> {
  const { data } = await axios.post<Post>(`${API_ENDPOINT}posts`, input);
  return data;
}

export async function updatePost(input: UpdatePostInput): Promise<Post> {
  const { data } = await axios.put<Post>(
    `${API_ENDPOINT}posts/${input.id}`,
    input,
  );
  return data;
}

export async function deletePost(id: number): Promise<void> {
  await axios.delete(`${API_ENDPOINT}posts/${id}`);
}

export const postsService = {
  fetchPosts,
  fetchPost,
  createPost,
  updatePost,
  deletePost,
};

