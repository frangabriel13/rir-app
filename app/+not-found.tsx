import { View, Text } from 'react-native';
import { Link, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <SafeAreaView className="flex-1 items-center justify-center bg-white px-6">
        <Text className="text-6xl mb-4">404</Text>
        <Text className="text-xl font-bold text-gray-900 mb-2">Pantalla no encontrada</Text>
        <Text className="text-gray-500 text-center mb-6">
          Esta ruta no existe en la aplicación.
        </Text>
        <Link href="/" className="text-primary-600 font-medium text-base">
          Volver al inicio
        </Link>
      </SafeAreaView>
    </>
  );
}
