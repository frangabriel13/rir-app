import { View, Text, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePosts } from '@/hooks/usePosts';
import { useCounterStore } from '@/store/counterStore';
import { PostCard } from '@/components/PostCard';
import { Button } from '@/components/ui/Button';

export default function HomeScreen() {
  const { data: posts, isLoading, isError, refetch, isFetching } = usePosts();
  const { count, increment, decrement } = useCounterStore();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 pt-6 pb-2">
        <Text className="text-2xl font-bold text-gray-900">Home</Text>
        <Text className="text-gray-500 mt-1">Estado local + datos remotos</Text>
      </View>

      {/* Ejemplo de estado con Zustand */}
      <View className="mx-4 my-3 p-4 bg-primary-50 rounded-xl border border-primary-100">
        <Text className="text-sm font-medium text-primary-700 mb-2">Contador (Zustand)</Text>
        <View className="flex-row items-center gap-3">
          <Button label="-" onPress={decrement} variant="outline" size="sm" />
          <Text className="text-2xl font-bold text-primary-600 min-w-[40px] text-center">
            {count}
          </Text>
          <Button label="+" onPress={increment} size="sm" />
        </View>
      </View>

      {/* Lista de posts desde API */}
      <Text className="px-4 text-sm font-medium text-gray-500 mb-2">Posts (JSONPlaceholder API)</Text>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : isError ? (
        <View className="flex-1 items-center justify-center px-4">
          <Text className="text-red-500 text-center mb-4">Error al cargar los posts</Text>
          <Button label="Reintentar" onPress={() => refetch()} />
        </View>
      ) : (
        <FlatList
          data={posts?.slice(0, 10)}
          keyExtractor={item => String(item.id)}
          contentContainerClassName="px-4 pb-6"
          ItemSeparatorComponent={() => <View className="h-3" />}
          refreshControl={
            <RefreshControl
              refreshing={isFetching && !isLoading}
              onRefresh={refetch}
              tintColor="#2563eb"
            />
          }
          renderItem={({ item }) => <PostCard post={item} />}
        />
      )}
    </SafeAreaView>
  );
}
