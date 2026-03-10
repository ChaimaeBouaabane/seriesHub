// SeriesHub API Service - Using TVMaze (Free, No API Key Required)
import axios from 'axios';
import { Show, Episode, Season, SearchResult } from '../types';

const TVMAZE_BASE = 'https://api.tvmaze.com';

// Helper to strip HTML tags from summary
const stripHtml = (html: string | null): string => {
  if (!html) return 'No description available.';
  return html.replace(/<[^>]*>/g, '').trim();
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
