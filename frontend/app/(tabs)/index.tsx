// SeriesHub Discover Screen
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { apiService } from '../../src/services/api';
import { ShowCard } from '../../src/components/ShowCard';
import { GenreChip } from '../../src/components/GenreChip';
import { AdBanner } from '../../src/components/AdBanner';
import { Show } from '../../src/types';

const GENRES = ['Drama', 'Comedy', 'Action', 'Thriller', 'Crime', 'Sci-Fi', 'Fantasy', 'Romance'];
const { width } = Dimensions.get('window');

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const [trending, setTrending] = useState<Show[]>([]);
  const [popular, setPopular] = useState<Show[]>([]);
  const [newShows, setNewShows] = useState<Show[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [genreShows, setGenreShows] = useState<Show[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [trendingData, popularData, newData] = await Promise.all([
        apiService.getTrendingShows(),
        apiService.getPopularShows(Math.floor(Math.random() * 10)),
        apiService.getNewShows(),
      ]);
      setTrending(trendingData);
      setPopular(popularData);
      setNewShows(newData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (selectedGenre) {
      apiService.getShowsByGenre(selectedGenre).then(setGenreShows);
    }
  }, [selectedGenre]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const navigateToShow = (showId: number) => {
    router.push(`/show/${showId}`);
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#8b5cf6" />
        <Text style={styles.loadingText}>Loading shows...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#8b5cf6"
        />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome to</Text>
          <Text style={styles.title}>SeriesHub</Text>
        </View>
        <View style={styles.logo}>
          <Ionicons name="tv" size={28} color="#8b5cf6" />
        </View>
      </View>

      {/* Genre Filter */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Browse by Genre</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.genreList}>
          {GENRES.map((genre) => (
            <GenreChip
              key={genre}
              genre={genre}
              isSelected={selectedGenre === genre}
              onPress={() => setSelectedGenre(selectedGenre === genre ? null : genre)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Genre Shows */}
      {selectedGenre && genreShows.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{selectedGenre} Shows</Text>
          <FlatList
            data={genreShows}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => `genre-${item.id}`}
            renderItem={({ item }) => (
              <View style={styles.horizontalCard}>
                <ShowCard show={item} onPress={() => navigateToShow(item.id)} />
              </View>
            )}
            contentContainerStyle={styles.horizontalList}
          />
        </View>
      )}

      {/* Trending Today */}
      {trending.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Today</Text>
            <Ionicons name="flame" size={20} color="#ff6b6b" />
          </View>
          <FlatList
            data={trending}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => `trending-${item.id}`}
            renderItem={({ item }) => (
              <View style={styles.horizontalCard}>
                <ShowCard show={item} onPress={() => navigateToShow(item.id)} />
              </View>
            )}
            contentContainerStyle={styles.horizontalList}
          />
        </View>
      )}

      {/* Ad Banner */}
      <AdBanner size="banner" />

      {/* Popular Shows */}
      {popular.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Shows</Text>
            <Ionicons name="star" size={20} color="#FFD700" />
          </View>
          <FlatList
            data={popular}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => `popular-${item.id}`}
            renderItem={({ item }) => (
              <View style={styles.horizontalCard}>
                <ShowCard show={item} onPress={() => navigateToShow(item.id)} />
              </View>
            )}
            contentContainerStyle={styles.horizontalList}
          />
        </View>
      )}

      {/* New Releases */}
      {newShows.length > 0 && (
        <View style={[styles.section, { marginBottom: 100 }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New Releases</Text>
            <Ionicons name="sparkles" size={20} color="#8b5cf6" />
          </View>
          <FlatList
            data={newShows}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => `new-${item.id}`}
            renderItem={({ item }) => (
              <View style={styles.horizontalCard}>
                <ShowCard show={item} onPress={() => navigateToShow(item.id)} />
              </View>
            )}
            contentContainerStyle={styles.horizontalList}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#888',
    marginTop: 12,
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  greeting: {
    color: '#888',
    fontSize: 14,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2a2a4a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  genreList: {
    paddingLeft: 16,
  },
  horizontalList: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  horizontalCard: {
    marginRight: 12,
    width: (width - 48) / 2,
  },
});
