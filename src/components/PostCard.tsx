import { View, Text, TouchableOpacity } from 'react-native';
import type { Post } from '@/types/api';

interface PostCardProps {
  post: Post;
  onPress?: (post: Post) => void;
}

export function PostCard({ post, onPress }: PostCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress?.(post)}
      className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm"
    >
      <View className="flex-row items-center mb-2">
        <View className="w-7 h-7 rounded-full bg-primary-100 items-center justify-center mr-2">
          <Text className="text-xs font-bold text-primary-700">{post.userId}</Text>
        </View>
        <Text className="text-xs text-gray-400">Post #{post.id}</Text>
      </View>

      <Text className="text-sm font-semibold text-gray-900 mb-1 capitalize" numberOfLines={2}>
        {post.title}
      </Text>
      <Text className="text-xs text-gray-500 leading-4" numberOfLines={3}>
        {post.body}
      </Text>
    </TouchableOpacity>
  );
}
