import { apiClient } from './api';
import type { Post } from '@/types/api';

export const postsService = {
  getAll: async (): Promise<Post[]> => {
    const { data } = await apiClient.get<Post[]>('/posts');
    return data;
  },

  getById: async (id: number): Promise<Post> => {
    const { data } = await apiClient.get<Post>(`/posts/${id}`);
    return data;
  },

  create: async (post: Omit<Post, 'id'>): Promise<Post> => {
    const { data } = await apiClient.post<Post>('/posts', post);
    return data;
  },
};
