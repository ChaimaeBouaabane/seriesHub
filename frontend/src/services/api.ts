// SeriesHub API Service - Using TVMaze (Free, No API Key Required)
import axios from 'axios';
import { Show, Episode, Season, StreamingInfo } from '../types';

const TVMAZE_BASE = 'https://api.tvmaze.com';

// Helper to strip HTML tags from summary
const stripHtml = (html: string | null): string => {
  if (!html) return 'No description available.';
  return html.replace(/<[^>]*>/g, '').trim();
};

// Transform streaming info
const transformStreamingInfo = (data: any, type: 'network' | 'streaming'): StreamingInfo | null => {
  if (!data) return null;
  return {
    name: data.name || 'Unknown',
    country: data.country?.name || null,
    officialSite: data.officialSite || null,
    type,
  };
};

// Transform TVMaze show to our Show type
const transformShow = (data: any): Show => ({
  id: data.id,
  name: data.name || 'Unknown',
  image: data.image?.original || data.image?.medium || null,
  rating: data.rating?.average || null,
  genres: data.genres || [],
  summary: stripHtml(data.summary),
  premiered: data.premiered || null,
  status: data.status || 'Unknown',
  network: data.network?.name || data.webChannel?.name || null,
  runtime: data.runtime || data.averageRuntime || null,
  language: data.language || 'English',
  type: data.type === 'Scripted' || data.type === 'Reality' ? 'tv' : 'tv',
  officialSite: data.officialSite || null,
  streamingInfo: transformStreamingInfo(data.network, 'network'),
  webChannel: transformStreamingInfo(data.webChannel, 'streaming'),
});

// Transform TVMaze episode to our Episode type
const transformEpisode = (data: any): Episode => ({
  id: data.id,
  name: data.name || 'Untitled',
  season: data.season,
  number: data.number,
  airdate: data.airdate || null,
  airtime: data.airtime || null,
  runtime: data.runtime || null,
  summary: stripHtml(data.summary),
  image: data.image?.original || data.image?.medium || null,
});

// Streaming platform data with colors and URLs
export const STREAMING_PLATFORMS: Record<string, { color: string; icon: string; searchUrl: string }> = {
  'Netflix': { color: '#E50914', icon: 'logo-netflix', searchUrl: 'https://www.netflix.com/search?q=' },
  'Amazon Prime Video': { color: '#00A8E1', icon: 'logo-amazon', searchUrl: 'https://www.amazon.com/s?k=' },
  'Amazon': { color: '#00A8E1', icon: 'logo-amazon', searchUrl: 'https://www.amazon.com/s?k=' },
  'Prime Video': { color: '#00A8E1', icon: 'logo-amazon', searchUrl: 'https://www.primevideo.com/search?phrase=' },
  'Hulu': { color: '#1CE783', icon: 'tv', searchUrl: 'https://www.hulu.com/search?q=' },
  'Disney+': { color: '#113CCF', icon: 'sparkles', searchUrl: 'https://www.disneyplus.com/search?q=' },
  'HBO': { color: '#8B5CF6', icon: 'tv', searchUrl: 'https://www.max.com/search?q=' },
  'HBO Max': { color: '#8B5CF6', icon: 'tv', searchUrl: 'https://www.max.com/search?q=' },
  'Max': { color: '#002BE7', icon: 'tv', searchUrl: 'https://www.max.com/search?q=' },
  'Apple TV+': { color: '#000000', icon: 'logo-apple', searchUrl: 'https://tv.apple.com/search?term=' },
  'Peacock': { color: '#000000', icon: 'tv', searchUrl: 'https://www.peacocktv.com/search?q=' },
  'Paramount+': { color: '#0064FF', icon: 'tv', searchUrl: 'https://www.paramountplus.com/search/?q=' },
  'CBS': { color: '#033963', icon: 'tv', searchUrl: 'https://www.cbs.com/search/?q=' },
  'NBC': { color: '#F37021', icon: 'tv', searchUrl: 'https://www.nbc.com/search?q=' },
  'ABC': { color: '#000000', icon: 'tv', searchUrl: 'https://abc.com/search?q=' },
  'FOX': { color: '#FF6A00', icon: 'tv', searchUrl: 'https://www.fox.com/search?q=' },
  'FX': { color: '#000000', icon: 'tv', searchUrl: 'https://www.fxnetworks.com/' },
  'AMC': { color: '#000000', icon: 'tv', searchUrl: 'https://www.amc.com/search?q=' },
  'AMC+': { color: '#000000', icon: 'tv', searchUrl: 'https://www.amcplus.com/' },
  'Showtime': { color: '#FF0000', icon: 'tv', searchUrl: 'https://www.sho.com/search?q=' },
  'Starz': { color: '#000000', icon: 'tv', searchUrl: 'https://www.starz.com/search?q=' },
  'Crunchyroll': { color: '#F47521', icon: 'tv', searchUrl: 'https://www.crunchyroll.com/search?q=' },
  'Funimation': { color: '#5B0BB5', icon: 'tv', searchUrl: 'https://www.funimation.com/search/?q=' },
  'YouTube': { color: '#FF0000', icon: 'logo-youtube', searchUrl: 'https://www.youtube.com/results?search_query=' },
  'YouTube Premium': { color: '#FF0000', icon: 'logo-youtube', searchUrl: 'https://www.youtube.com/results?search_query=' },
  'default': { color: '#8b5cf6', icon: 'tv', searchUrl: 'https://www.google.com/search?q=' },
};

// Get platform info
export const getPlatformInfo = (platformName: string) => {
  return STREAMING_PLATFORMS[platformName] || STREAMING_PLATFORMS['default'];
};

// Generate YouTube trailer search URL
export const getTrailerUrl = (showName: string): string => {
  const query = encodeURIComponent(`${showName} official trailer`);
  return `https://www.youtube.com/results?search_query=${query}`;
};

// Generate watch URL based on platform
export const getWatchUrl = (platformName: string, showName: string): string => {
  const platform = getPlatformInfo(platformName);
  return `${platform.searchUrl}${encodeURIComponent(showName)}`;
};

export const apiService = {
  // Get trending/popular shows
  async getTrendingShows(): Promise<Show[]> {
    try {
      // Get shows from schedule (airing today) - these are trending
      const today = new Date().toISOString().split('T')[0];
      const response = await axios.get(`${TVMAZE_BASE}/schedule?date=${today}`);
      
      // Get unique shows from today's schedule
      const uniqueShows = new Map();
      response.data.forEach((item: any) => {
        if (item.show && !uniqueShows.has(item.show.id)) {
          uniqueShows.set(item.show.id, transformShow(item.show));
        }
      });
      
      return Array.from(uniqueShows.values()).slice(0, 20);
    } catch (error) {
      console.error('Error fetching trending shows:', error);
      return [];
    }
  },

  // Get popular shows (using page index for variety)
  async getPopularShows(page: number = 0): Promise<Show[]> {
    try {
      const response = await axios.get(`${TVMAZE_BASE}/shows?page=${page}`);
      return response.data
        .filter((show: any) => show.rating?.average && show.rating.average >= 7)
        .map(transformShow)
        .slice(0, 30);
    } catch (error) {
      console.error('Error fetching popular shows:', error);
      return [];
    }
  },

  // Search shows
  async searchShows(query: string): Promise<Show[]> {
    try {
      const response = await axios.get(`${TVMAZE_BASE}/search/shows?q=${encodeURIComponent(query)}`);
      return response.data.map((item: any) => transformShow(item.show));
    } catch (error) {
      console.error('Error searching shows:', error);
      return [];
    }
  },

  // Get show details
  async getShowDetails(id: number): Promise<Show | null> {
    try {
      const response = await axios.get(`${TVMAZE_BASE}/shows/${id}`);
      return transformShow(response.data);
    } catch (error) {
      console.error('Error fetching show details:', error);
      return null;
    }
  },

  // Get seasons for a show
  async getSeasons(showId: number): Promise<Season[]> {
    try {
      const response = await axios.get(`${TVMAZE_BASE}/shows/${showId}/seasons`);
      return response.data.map((season: any) => ({
        id: season.id,
        number: season.number,
        episodeCount: season.episodeOrder || 0,
        premiereDate: season.premiereDate || null,
        endDate: season.endDate || null,
        image: season.image?.original || season.image?.medium || null,
      }));
    } catch (error) {
      console.error('Error fetching seasons:', error);
      return [];
    }
  },

  // Get episodes for a show
  async getEpisodes(showId: number): Promise<Episode[]> {
    try {
      const response = await axios.get(`${TVMAZE_BASE}/shows/${showId}/episodes`);
      return response.data.map(transformEpisode);
    } catch (error) {
      console.error('Error fetching episodes:', error);
      return [];
    }
  },

  // Get shows by genre
  async getShowsByGenre(genre: string, page: number = 0): Promise<Show[]> {
    try {
      const response = await axios.get(`${TVMAZE_BASE}/shows?page=${page}`);
      return response.data
        .filter((show: any) => show.genres?.includes(genre))
        .map(transformShow)
        .slice(0, 20);
    } catch (error) {
      console.error('Error fetching shows by genre:', error);
      return [];
    }
  },

  // Get new/recent shows
  async getNewShows(): Promise<Show[]> {
    try {
      const response = await axios.get(`${TVMAZE_BASE}/shows?page=200`);
      return response.data
        .filter((show: any) => {
          if (!show.premiered) return false;
          const premiereYear = new Date(show.premiered).getFullYear();
          return premiereYear >= 2024;
        })
        .map(transformShow)
        .slice(0, 20);
    } catch (error) {
      console.error('Error fetching new shows:', error);
      return [];
    }
  },
};
