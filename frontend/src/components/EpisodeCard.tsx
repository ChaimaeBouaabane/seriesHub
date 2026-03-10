// SeriesHub Episode Card Component
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Episode } from '../types';

interface EpisodeCardProps {
  episode: Episode;
  isWatched: boolean;
  onToggleWatched: () => void;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({
  episode,
  isWatched,
  onToggleWatched,
}) => {
  const formatDate = (date: string | null) => {
    if (!date) return 'TBA';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <View style={[styles.card, isWatched && styles.watchedCard]}>
      <View style={styles.imageContainer}>
        {episode.image ? (
          <Image source={{ uri: episode.image }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="play-circle-outline" size={24} color="#666" />
          </View>
        )}
      </View>
      
      <View style={styles.info}>
        <Text style={styles.episodeNumber}>
          S{episode.season.toString().padStart(2, '0')}E{episode.number.toString().padStart(2, '0')}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {episode.name}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.date}>{formatDate(episode.airdate)}</Text>
          {episode.runtime && (
            <Text style={styles.runtime}>{episode.runtime} min</Text>
          )}
        </View>
      </View>
      
      <TouchableOpacity
        style={[styles.watchButton, isWatched && styles.watchedButton]}
        onPress={onToggleWatched}
      >
        <Ionicons
          name={isWatched ? 'checkmark-circle' : 'checkmark-circle-outline'}
          size={28}
          color={isWatched ? '#4CAF50' : '#666'}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#2a2a4a',
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    alignItems: 'center',
  },
  watchedCard: {
    opacity: 0.7,
    backgroundColor: '#1f1f3a',
  },
  imageContainer: {
    width: 80,
    height: 60,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#1a1a2e',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  episodeNumber: {
    color: '#8b5cf6',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
  },
  title: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    color: '#888',
    fontSize: 11,
  },
  runtime: {
    color: '#888',
    fontSize: 11,
    marginLeft: 8,
  },
  watchButton: {
    padding: 8,
  },
  watchedButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 20,
  },
});
