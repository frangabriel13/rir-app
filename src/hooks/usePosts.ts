import { useQuery } from '@tanstack/react-query';
import { postsService } from '@/services/posts';

export const POSTS_QUERY_KEY = ['posts'] as const;

export function usePosts() {
  return useQuery({
    queryKey: POSTS_QUERY_KEY,
    queryFn: postsService.getAll,
  });
}

export function usePost(id: number) {
  return useQuery({
    queryKey: [...POSTS_QUERY_KEY, id],
    queryFn: () => postsService.getById(id),
    enabled: !!id,
  });
}
