export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  style: string;
  timestamp: number;
}

export enum ArtStyle {
  REALISTIC = 'Realistic',
  ANIME = 'Anime',
  CYBERPUNK = 'Cyberpunk',
  FANTASY = 'Fantasy',
  OIL_PAINTING = 'Oil Painting',
  CINEMATIC = 'Cinematic',
  NONE = 'No Style'
}

export interface GenerationRequest {
  prompt: string;
  style: ArtStyle;
}