import { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { getFavorites, removeFromFavorites } from '@/services/propertyService';
import { Property } from '@/types/property';

export default function Favorites() {
  const { user } = useAuthStore();
  const [favorites, setFavorites] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    if (!user?.id) {
      setIsLoading(false);
      return;
    }
    try {
      setError(null);
      const data = await getFavorites(user.id);
      setFavorites(data);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load favorites.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [user?.id]);

  async function handleRemove(propertyId: string) {
    if (!user?.id) return;
    try {
      await removeFromFavorites(user.id, propertyId);
      setFavorites((prev) => prev.filter((p) => p.id !== propertyId));
    } catch (e: any) {
      setError(e?.message ?? 'Failed to remove favorite.');
    }
  }

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 120 }}>
        <View className="px-5 pt-6">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-[26px] font-bold text-primary">Your Favorites</Text>
              <Text className="text-on-surface-variant text-sm mt-1">
                {favorites.length} Saved
              </Text>
            </View>
          </View>
        </View>

        {isLoading ? (
          <View className="flex-1 items-center justify-center mt-10">
            <ActivityIndicator size="large" color="#03224d" />
          </View>
        ) : error ? (
          <View className="mx-5 mt-6 bg-red-50 rounded-[20px] p-5">
            <Text className="text-red-600 text-sm">{error}</Text>
          </View>
        ) : favorites.length === 0 ? (
          <View className="items-center justify-center mt-16 px-8">
            <MaterialIcons name="favorite-border" size={48} color="#9ca3af" />
            <Text className="text-on-surface-variant text-base mt-4 text-center">
              No saved properties yet.
            </Text>
          </View>
        ) : (
          <View className="mt-6 px-5 gap-4">
            {favorites.map((p) => (
              <View
                key={p.id}
                className="flex-row items-center gap-4 bg-white p-3 rounded-[20px] shadow-sm border border-surface-container-low"
              >
                <View className="w-24 h-24 rounded-[16px] bg-surface-container-high items-center justify-center">
                  <MaterialIcons name="house" size={32} color="#747780" />
                </View>
                <View className="flex-1 py-1">
                  <Text className="text-base font-bold text-primary">{p.title}</Text>
                  <Text className="text-on-surface-variant text-xs mt-0.5">
                    {typeof p.price === 'number' ? p.price.toLocaleString() : p.price}
                  </Text>
                  <Text className="text-on-surface-variant text-xs mt-1">
                    {typeof p.location === 'string' ? p.location : p.location?.address}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => handleRemove(p.id)}>
                  <MaterialIcons name="favorite" size={22} color="#835400" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}