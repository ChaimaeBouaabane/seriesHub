// SeriesHub Show Details Screen with Watch Options
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Linking,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import { apiService, getPlatformInfo, getTrailerUrl, getWatchUrl } from '../../src/services/api';
import { storageService } from '../../src/services/storage';
import { EpisodeCard } from '../../src/components/EpisodeCard';
import { AdBanner, trackShowDetailView } from '../../src/components/AdBanner';
import { Show, Episode, Season } from '../../src/types';

const { width, height } = Dimensions.get('window');

export default function ShowDetailsScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [show, setShow] = useState<Show | null>(null);
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<number>(1);
  const [watchedEpisodes, setWatchedEpisodes] = useState<number[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadShowData = useCallback(async () => {
    if (!id) return;
    
    setLoading(true);
    try {
      const showId = parseInt(id);
      const [showData, seasonsData, episodesData, favStatus, watched] = await Promise.all([
        apiService.getShowDetails(showId),
        apiService.getSeasons(showId),
        apiService.getEpisodes(showId),
        storageService.isFavorite(showId),
        storageService.getWatchedEpisodes(showId),
      ]);
      
      setShow(showData);
      setSeasons(seasonsData);
      setEpisodes(episodesData);
      setIsFavorite(favStatus);
      setWatchedEpisodes(watched);
    } catch (error) {
      console.error('Error loading show:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadShowData();
    // Track view for interstitial ad frequency
    trackShowDetailView();
  }, [loadShowData]);

  const handleToggleFavorite = async () => {
    if (!show) return;
    
    if (isFavorite) {
      await storageService.removeFavorite(show.id);
      setIsFavorite(false);
    } else {
      await storageService.addFavorite({
        id: show.id,
        name: show.name,
        image: show.image,
        addedAt: new Date().toISOString(),
      });
      setIsFavorite(true);
    }
  };

  const handleToggleWatched = async (episodeId: number) => {
    if (!id) return;
    
    const isNowWatched = await storageService.toggleWatchedEpisode(parseInt(id), episodeId);
    setWatchedEpisodes(prev => 
      isNowWatched 
        ? [...prev, episodeId]
        : prev.filter(e => e !== episodeId)
    );
  };

  const handleMarkSeasonWatched = async () => {
    if (!id) return;
    
    const seasonEpisodes = episodes
      .filter(e => e.season === selectedSeason)
      .map(e => e.id);
    
    await storageService.markSeasonWatched(parseInt(id), seasonEpisodes);
    setWatchedEpisodes(prev => [...new Set([...prev, ...seasonEpisodes])]);
  };

  // Open trailer on YouTube
  const handleWatchTrailer = async () => {
    if (!show) return;
    const url = getTrailerUrl(show.name);
    try {
      await WebBrowser.openBrowserAsync(url);
    } catch (error) {
      Linking.openURL(url);
    }
  };

  // Open official site
  const handleOpenOfficialSite = async () => {
    if (!show?.officialSite) return;
    try {
      await WebBrowser.openBrowserAsync(show.officialSite);
    } catch (error) {
      Linking.openURL(show.officialSite);
    }
  };

  // Open streaming platform
  const handleWatchOnPlatform = async (platformName: string) => {
    if (!show) return;
    const url = getWatchUrl(platformName, show.name);
    try {
      await WebBrowser.openBrowserAsync(url);
    } catch (error) {
      Linking.openURL(url);
    }
  };

  // Get where to watch info
  const getWhereToWatch = () => {
    if (!show) return null;
    
    const platforms = [];
    
    if (show.webChannel) {
      platforms.push({
        name: show.webChannel.name,
        type: 'streaming' as const,
        officialSite: show.webChannel.officialSite,
      });
    }
    
    if (show.streamingInfo) {
      platforms.push({
        name: show.streamingInfo.name,
        type: 'network' as const,
        officialSite: show.streamingInfo.officialSite,
      });
    }
    
    return platforms.length > 0 ? platforms : null;
  };

  const seasonEpisodes = episodes.filter(e => e.season === selectedSeason);
  const watchedInSeason = seasonEpisodes.filter(e => watchedEpisodes.includes(e.id)).length;
  const whereToWatch = getWhereToWatch();

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#8b5cf6" />
      </View>
    );
  }

  if (!show) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>Show not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButtonSmall}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          {show.image ? (
            <Image source={{ uri: show.image }} style={styles.heroImage} />
          ) : (
            <View style={[styles.heroImage, styles.heroPlaceholder]}>
              <Ionicons name="tv-outline" size={80} color="#666" />
            </View>
          )}
          <View style={styles.heroGradient} />
          
          {/* Back Button */}
          <TouchableOpacity
            style={[styles.backButton, { top: insets.top + 8 }]}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          
          {/* Favorite Button */}
          <TouchableOpacity
            style={[styles.favoriteButton, { top: insets.top + 8 }]}
            onPress={handleToggleFavorite}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite ? '#ff6b6b' : '#fff'}
            />
          </TouchableOpacity>
        </View>

        {/* Show Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.showTitle}>{show.name}</Text>
          
          <View style={styles.metaRow}>
            {show.rating && (
              <View style={styles.metaItem}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.metaText}>{show.rating.toFixed(1)}</Text>
              </View>
            )}
            {show.premiered && (
              <View style={styles.metaItem}>
                <Ionicons name="calendar" size={16} color="#888" />
                <Text style={styles.metaText}>{show.premiered.split('-')[0]}</Text>
              </View>
            )}
            {show.runtime && (
              <View style={styles.metaItem}>
                <Ionicons name="time" size={16} color="#888" />
                <Text style={styles.metaText}>{show.runtime} min</Text>
              </View>
            )}
            <View style={[styles.statusBadge, show.status === 'Running' && styles.statusRunning]}>
              <Text style={styles.statusText}>{show.status}</Text>
            </View>
          </View>

          {show.genres.length > 0 && (
            <View style={styles.genresRow}>
              {show.genres.map((genre) => (
                <View key={genre} style={styles.genreTag}>
                  <Text style={styles.genreText}>{genre}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            {/* Watch Trailer Button */}
            <TouchableOpacity
              style={styles.trailerButton}
              onPress={handleWatchTrailer}
            >
              <Ionicons name="play-circle" size={22} color="#fff" />
              <Text style={styles.trailerButtonText}>Watch Trailer</Text>
            </TouchableOpacity>

            {/* Official Site Button */}
            {show.officialSite && (
              <TouchableOpacity
                style={styles.officialButton}
                onPress={handleOpenOfficialSite}
              >
                <Ionicons name="globe-outline" size={20} color="#8b5cf6" />
                <Text style={styles.officialButtonText}>Official Site</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Where to Watch Section */}
          <View style={styles.whereToWatchSection}>
            <Text style={styles.whereToWatchTitle}>
              <Ionicons name="tv" size={18} color="#fff" /> Where to Watch
            </Text>
            
            {whereToWatch ? (
              <View style={styles.platformsContainer}>
                {whereToWatch.map((platform, index) => {
                  const platformInfo = getPlatformInfo(platform.name);
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[styles.platformButton, { borderColor: platformInfo.color }]}
                      onPress={() => handleWatchOnPlatform(platform.name)}
                    >
                      <Ionicons 
                        name={platformInfo.icon as any} 
                        size={20} 
                        color={platformInfo.color} 
                      />
                      <View style={styles.platformInfo}>
                        <Text style={[styles.platformName, { color: platformInfo.color }]}>
                          {platform.name}
                        </Text>
                        <Text style={styles.platformType}>
                          {platform.type === 'streaming' ? 'Streaming' : 'TV Network'}
                        </Text>
                      </View>
                      <Ionicons name="open-outline" size={18} color="#888" />
                    </TouchableOpacity>
                  );
                })}
              </View>
            ) : (
              <View style={styles.noPlatformContainer}>
                <Text style={styles.noPlatformText}>
                  Search on popular platforms:
                </Text>
                <View style={styles.popularPlatforms}>
                  {['Netflix', 'Prime Video', 'Disney+', 'HBO Max'].map((platform) => {
                    const platformInfo = getPlatformInfo(platform);
                    return (
                      <TouchableOpacity
                        key={platform}
                        style={styles.popularPlatformButton}
                        onPress={() => handleWatchOnPlatform(platform)}
                      >
                        <Ionicons 
                          name={platformInfo.icon as any} 
                          size={18} 
                          color={platformInfo.color} 
                        />
                        <Text style={styles.popularPlatformText}>{platform}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </View>

          {show.network && (
            <Text style={styles.network}>
              <Ionicons name="wifi" size={14} color="#8b5cf6" /> Originally on {show.network}
            </Text>
          )}

          <Text style={styles.summary}>{show.summary}</Text>
          
          {/* Ad Banner */}
          <AdBanner size="banner" />
        </View>

        {/* Episodes Section */}
        {seasons.length > 0 && (
          <View style={styles.episodesSection}>
            <View style={styles.episodesHeader}>
              <Text style={styles.sectionTitle}>Episodes</Text>
              <Text style={styles.progressText}>
                {watchedInSeason}/{seasonEpisodes.length} watched
              </Text>
            </View>

            {/* Season Tabs */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.seasonTabs}>
              {seasons.map((season) => (
                <TouchableOpacity
                  key={season.id}
                  style={[
                    styles.seasonTab,
                    selectedSeason === season.number && styles.seasonTabActive,
                  ]}
                  onPress={() => setSelectedSeason(season.number)}
                >
                  <Text
                    style={[
                      styles.seasonTabText,
                      selectedSeason === season.number && styles.seasonTabTextActive,
                    ]}
                  >
                    Season {season.number}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Mark Season Watched */}
            {seasonEpisodes.length > 0 && watchedInSeason < seasonEpisodes.length && (
              <TouchableOpacity
                style={styles.markAllButton}
                onPress={handleMarkSeasonWatched}
              >
                <Ionicons name="checkmark-done" size={18} color="#8b5cf6" />
                <Text style={styles.markAllText}>Mark season as watched</Text>
              </TouchableOpacity>
            )}

            {/* Episode List */}
            <View style={styles.episodeList}>
              {seasonEpisodes.map((episode) => (
                <EpisodeCard
                  key={episode.id}
                  episode={episode}
                  isWatched={watchedEpisodes.includes(episode.id)}
                  onToggleWatched={() => handleToggleWatched(episode.id)}
                />
              ))}
            </View>
          </View>
        )}

        <View style={{ height: 50 }} />
      </ScrollView>
    </View>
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
  errorText: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 16,
  },
  backButtonSmall: {
    backgroundColor: '#8b5cf6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  heroContainer: {
    height: height * 0.4,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroPlaceholder: {
    backgroundColor: '#2a2a4a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
    backgroundColor: 'rgba(26, 26, 46, 0.9)',
  },
  backButton: {
    position: 'absolute',
    left: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    padding: 16,
    marginTop: -80,
  },
  showTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 8,
  },
  metaText: {
    color: '#888',
    fontSize: 14,
    marginLeft: 4,
  },
  statusBadge: {
    backgroundColor: '#3a3a5a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusRunning: {
    backgroundColor: '#4CAF50',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  genresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  genreTag: {
    backgroundColor: '#2a2a4a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  genreText: {
    color: '#8b5cf6',
    fontSize: 12,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  trailerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E50914',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  trailerButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  officialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#8b5cf6',
    gap: 8,
  },
  officialButtonText: {
    color: '#8b5cf6',
    fontSize: 15,
    fontWeight: '600',
  },
  whereToWatchSection: {
    backgroundColor: '#2a2a4a',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  whereToWatchTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  platformsContainer: {
    gap: 10,
  },
  platformButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  platformInfo: {
    flex: 1,
    marginLeft: 12,
  },
  platformName: {
    fontSize: 16,
    fontWeight: '600',
  },
  platformType: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  noPlatformContainer: {
    alignItems: 'center',
  },
  noPlatformText: {
    color: '#888',
    fontSize: 14,
    marginBottom: 12,
  },
  popularPlatforms: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  popularPlatformButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  popularPlatformText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
  network: {
    color: '#8b5cf6',
    fontSize: 14,
    marginBottom: 16,
  },
  summary: {
    color: '#aaa',
    fontSize: 14,
    lineHeight: 22,
  },
  episodesSection: {
    marginTop: 24,
  },
  episodesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  progressText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
  },
  seasonTabs: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  seasonTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#2a2a4a',
    marginRight: 8,
  },
  seasonTabActive: {
    backgroundColor: '#8b5cf6',
  },
  seasonTabText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '500',
  },
  seasonTabTextActive: {
    color: '#fff',
  },
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 12,
    backgroundColor: '#2a2a4a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#8b5cf6',
  },
  markAllText: {
    color: '#8b5cf6',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  episodeList: {
    paddingHorizontal: 16,
  },
});
