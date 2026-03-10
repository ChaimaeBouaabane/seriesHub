// SeriesHub Types

export interface StreamingInfo {
  name: string;
  country: string | null;
  officialSite: string | null;
  type: 'network' | 'streaming';
}

export interface Show {
  id: number;
  name: string;
  image: string | null;
  rating: number | null;
  genres: string[];
  summary: string;
  premiered: string | null;
  status: string;
  network: string | null;
  runtime: number | null;
  language: string;
  type: 'tv' | 'movie';
  officialSite: string | null;
  streamingInfo: StreamingInfo | null;
  webChannel: StreamingInfo | null;
}

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number;
  airdate: string | null;
  airtime: string | null;
  runtime: number | null;
  summary: string;
  image: string | null;
}

export interface Season {
  id: number;
  number: number;
  episodeCount: number;
  premiereDate: string | null;
  endDate: string | null;
  image: string | null;
}

export interface FavoriteShow {
  id: number;
  name: string;
  image: string | null;
  addedAt: string;
}

export interface SearchResult {
  score: number;
  show: Show;
}
