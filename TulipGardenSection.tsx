export interface SongItem {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  note: string;
  audioUrl?: string;
  spotifyEmbedUrl?: string;
}

export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  caption: string;
  details: string;
  imageUrl: string;
  likesCount: number;
  isLiked?: boolean;
}

export interface ReasonItem {
  id: string;
  number: number;
  title: string;
  description: string;
  icon?: string;
}

export interface BucketListItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  status: 'wishlist' | 'completed';
  dateCompleted?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  location?: string;
  date?: string;
}

export interface VoiceNoteItem {
  id: string;
  title: string;
  duration: string;
  date: string;
  note: string;
  audioUrl?: string;
}

export interface AppData {
  herName: string;
  hisName: string;
  herProfileImage: string;
  hisProfileImage: string;
  heroHeading: string;
  heroSubtitle: string;
  reunionDate: string;
  letterText: string;
  playlist: SongItem[];
  memories: MemoryItem[];
  reasons: ReasonItem[];
  bucketList: BucketListItem[];
  gallery: GalleryPhoto[];
  voiceNotes: VoiceNoteItem[];
}
