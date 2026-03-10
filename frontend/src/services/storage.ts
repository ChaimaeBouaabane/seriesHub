// SeriesHub Local Storage Service
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavoriteShow } from '../types';

const FAVORITES_KEY = '@serieshub_favorites';
const WATCHED_KEY = '@serieshub_watched';

export const storageService = {
  // Favorites Management
  async getFavorites(): Promise<FavoriteShow[]> {
    try {
      const data = await AsyncStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  },

  async addFavorite(show: FavoriteShow): Promise<boolean> {
    try {
      const favorites = await this.getFavorites();
      if (favorites.some(f => f.id === show.id)) {
        return false; // Already exists
      }
      favorites.unshift(show);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      return true;
    } catch (error) {
      console.error('Error adding favorite:', error);
      return false;
    }
  },

  async removeFavorite(showId: number): Promise<boolean> {
    try {
      const favorites = await this.getFavorites();
      const filtered = favorites.filter(f => f.id !== showId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error removing favorite:', error);
      return false;
    }
  },

  async isFavorite(showId: number): Promise<boolean> {
    try {
      const favorites = await this.getFavorites();
      return favorites.some(f => f.id === showId);
    } catch (error) {
      return false;
    }
  },

  // Watched Episodes Management
  async getWatchedEpisodes(showId: number): Promise<number[]> {
    try {
      const data = await AsyncStorage.getItem(`${WATCHED_KEY}_${showId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting watched episodes:', error);
      return [];
    }
  },

  async toggleWatchedEpisode(showId: number, episodeId: number): Promise<boolean> {
    try {
      const watched = await this.getWatchedEpisodes(showId);
      const index = watched.indexOf(episodeId);
      
      if (index > -1) {
        watched.splice(index, 1);
      } else {
        watched.push(episodeId);
      }
      
      await AsyncStorage.setItem(`${WATCHED_KEY}_${showId}`, JSON.stringify(watched));
      return index === -1; // Returns true if episode was marked as watched
    } catch (error) {
      console.error('Error toggling watched episode:', error);
      return false;
    }
  },

  async markSeasonWatched(showId: number, episodeIds: number[]): Promise<void> {
    try {
      const watched = await this.getWatchedEpisodes(showId);
      const newWatched = [...new Set([...watched, ...episodeIds])];
      await AsyncStorage.setItem(`${WATCHED_KEY}_${showId}`, JSON.stringify(newWatched));
    } catch (error) {
      console.error('Error marking season watched:', error);
    }
  },
};
