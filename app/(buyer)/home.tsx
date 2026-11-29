import { useEffect, useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { getProperties } from '@/services/propertyService';
import { Property } from '@/types/property';

const CHIPS = ['All', 'Houses', 'Apartments', 'AR-Ready', 'Verified Only'];

export default function BuyerHome() {
  const router = useRouter();
  const { user } = useAuthStore();
  const displayName = user?.fullName || user?.user_metadata?.full_name || 'there';

  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setError(null);
        const data = await getProperties();
        setProperties(data);
      } catch (e: any) {
        setError(e?.message ?? 'Failed to load properties.');
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const locationText = (p: Property) =>
    typeof p.location === 'string' ? p.location : p.location?.address ?? '';

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Top App Bar */}
        <View className="flex-row justify-between items-center px-5 py-3">
          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 rounded-full bg-surface-container-high items-center justify-center">
              <MaterialIcons name="person" size={22} color="#03224d" />
            </View>
            <Text className="text-[24px] font-bold text-primary">Hi {displayName} 👋</Text>
          </View>
          <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-surface-container-lowest shadow-sm">
            <MaterialIcons name="notifications" size={22} color="#03224d" />
          </TouchableOpacity>
        </View>

        {/* Search & Filter */}
        <View className="flex-row items-center gap-3 px-5 mt-4">
          <View className="flex-1 flex-row items-center bg-white rounded-full shadow-sm border border-surface-container px-4 py-3">
            <MaterialIcons name="search" size={20} color="#747780" />
            <TextInput
              placeholder="Search dream homes..."
              placeholderTextColor="#747780"
              className="flex-1 ml-2 text-base text-on-surface"
            />
            <MaterialIcons name="mic" size={20} color="#747780" />
          </View>
          <TouchableOpacity className="w-12 h-12 items-center justify-center rounded-full bg-primary">
            <MaterialIcons name="tune" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-5"
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
        >
          {CHIPS.map((chip, i) => (
            <TouchableOpacity
              key={chip}
              className={`px-6 py-2.5 rounded-full ${i === 0 ? 'bg-primary' : 'bg-white border border-surface-container'}`}
            >
              <Text className={`text-sm font-semibold ${i === 0 ? 'text-on-primary' : 'text-on-surface-variant'}`}>
                {chip}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Properties */}
        <View className="mt-8 px-5">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-[22px] font-bold text-primary">Properties</Text>
            <Text className="text-xs text-on-surface-variant">
              {properties.length} found
            </Text>
          </View>

          {isLoading ? (
            <View className="items-center justify-center py-10">
              <ActivityIndicator size="large" color="#03224d" />
            </View>
          ) : error ? (
            <View className="bg-red-50 rounded-[20px] p-5">
              <Text className="text-red-600 text-sm">{error}</Text>
            </View>
          ) : properties.length === 0 ? (
            <View className="items-center justify-center py-10">
              <MaterialIcons name="home-work" size={48} color="#9ca3af" />
              <Text className="text-on-surface-variant text-base mt-4 text-center">
                No properties available yet.
              </Text>
            </View>
          ) : (
            properties.map((p) => (
              <TouchableOpacity
                key={p.id}
                onPress={() => router.push({ pathname: '/(buyer)/property-details', params: { propertyId: p.id } })}
                className="flex-row gap-4 bg-white p-3 rounded-[20px] shadow-sm border border-surface-container-low mb-4"
              >
                <View className="w-28 h-28 rounded-[16px] bg-surface-container-high items-center justify-center">
                  <MaterialIcons name="home" size={32} color="#747780" />
                </View>
                <View className="flex-1 py-1 justify-between">
                  <View>
                    <Text className="text-base font-bold text-primary flex-shrink">{p.title}</Text>
                    <Text className="text-on-surface-variant text-xs mt-1">{locationText(p)}</Text>
                  </View>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-primary font-bold text-lg">
                      {typeof p.price === 'number' ? p.price.toLocaleString() : p.price}
                    </Text>
                    <Text className="text-xs text-on-surface-variant capitalize">{p.status}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Bottom Nav Bar */}
      <View className="absolute bottom-6 left-6 right-6 flex-row items-center bg-white/70 backdrop-blur-xl border border-white/30 shadow-lg rounded-full px-2 py-3">
        <View className="flex-1 flex-row justify-evenly">
          <Link href="/(buyer)/home" asChild>
            <TouchableOpacity className="flex-col items-center justify-center gap-0.5">
              <MaterialIcons name="home" size={22} color="#835400" />
              <Text className="text-xs font-bold text-secondary">Home</Text>
              <View className="w-1 h-1 rounded-full bg-secondary" />
            </TouchableOpacity>
          </Link>
          <Link href="/(buyer)/favorites" asChild>
            <TouchableOpacity className="flex-col items-center justify-center">
              <MaterialIcons name="favorite" size={22} color="#44474f" />
              <Text className="text-xs font-semibold text-on-surface-variant">Favorites</Text>
            </TouchableOpacity>
          </Link>
        </View>

        <Link href="/(buyer)/home" asChild>
          <TouchableOpacity className="w-16 h-16 -mt-10 bg-primary rounded-full items-center justify-center shadow-lg z-10">
            <MaterialIcons name="search" size={28} color="#fff" />
          </TouchableOpacity>
        </Link>

        <View className="flex-1 flex-row justify-evenly">
          <Link href="/(buyer)/schedule-appointment" asChild>
            <TouchableOpacity className="flex-col items-center justify-center">
              <MaterialIcons name="calendar-today" size={22} color="#44474f" />
              <Text className="text-xs font-semibold text-on-surface-variant">Appointments</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/(buyer)/profile" asChild>
            <TouchableOpacity className="flex-col items-center justify-center">
              <MaterialIcons name="person" size={22} color="#44474f" />
              <Text className="text-xs font-semibold text-on-surface-variant">Profile</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </View>
  );
}