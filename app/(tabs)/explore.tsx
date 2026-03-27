import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDebounce } from '@/hooks/useDebounce';
import { useState } from 'react';
import { TextInput } from 'react-native';

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerClassName="px-4 pt-6 pb-10">
        <Text className="text-2xl font-bold text-gray-900">Explore</Text>
        <Text className="text-gray-500 mt-1 mb-6">Ejemplo de hook personalizado (useDebounce)</Text>

        <TextInput
          className="border border-gray-200 rounded-xl px-4 py-3 text-gray-900 bg-gray-50"
          placeholder="Escribí algo..."
          value={query}
          onChangeText={setQuery}
          placeholderTextColor="#9ca3af"
        />

        <View className="mt-4 p-4 bg-gray-50 rounded-xl">
          <Text className="text-xs text-gray-400 mb-1">Valor inmediato:</Text>
          <Text className="text-gray-800">{query || '—'}</Text>
          <Text className="text-xs text-gray-400 mt-3 mb-1">Valor debounced (400ms):</Text>
          <Text className="text-primary-600 font-medium">{debouncedQuery || '—'}</Text>
        </View>

        <View className="mt-6 p-4 bg-primary-50 rounded-xl border border-primary-100">
          <Text className="text-sm font-semibold text-primary-700 mb-1">¿Cómo funciona?</Text>
          <Text className="text-sm text-gray-600 leading-5">
            {`useDebounce retrasa la actualización del valor hasta que el usuario deja de escribir por 400ms. Útil para búsquedas que hacen llamadas a una API.`}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
