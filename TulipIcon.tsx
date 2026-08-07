import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { initialAppData } from '../data/defaultData';
import { Play, Pause, Music, Disc, Plus, Edit2, Trash2, ExternalLink, Camera } from 'lucide-react';
import { SongItem } from '../types';
import { TulipDivider, TulipIcon } from './TulipIcon';
import { romanticAudio } from '../utils/audio';
import { compressImageFile } from '../utils/imageCompressor';

interface MusicPlayerWidgetProps {
  songs: SongItem[];
  onUpdateSongs: (songs: SongItem[]) => void;
}

export const MusicPlayerWidget: React.FC<MusicPlayerWidgetProps> = ({
  songs,
  onUpdateSongs,
}) => {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [editingSong, setEditingSong] = useState<SongItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  useEffect(() => {
    const handleBirthdayMelody = () => {
      setIsPlaying(false);
    };
    const handleLofiState = (e: Event) => {
      const customEvent = e as CustomEvent<{ isPlaying: boolean }>;
      if (customEvent.detail && typeof customEvent.detail.isPlaying === 'boolean') {
        setIsPlaying(customEvent.detail.isPlaying);
      }
    };

    window.addEventListener('birthday-melody-started', handleBirthdayMelody);
    window.addEventListener('lofi-state-changed', handleLofiState);

    return () => {
      window.removeEventListener('birthday-melody-started', handleBirthdayMelody);
      window.removeEventListener('lofi-state-changed', handleLofiState);
    };
  }, []);

  const activeSong = songs[currentSongIndex] || songs[0];

  const handleTogglePlay = (index?: number) => {
    if (index !== undefined && index !== currentSongIndex) {
      setCurrentSongIndex(index);
      setIsPlaying(true);
      romanticAudio.playSoftChime();
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      romanticAudio.stopBackgroundPianoMelody();
    } else {
      setIsPlaying(true);
      romanticAudio.startBackgroundPianoMelody();
      romanticAudio.playSoftChime();
    }
  };

  const handleSaveSong = (songToSave: SongItem) => {
    let updated: SongItem[];
    if (songs.some((s) => s.id === songToSave.id)) {
      updated = songs.map((s) => (s.id === songToSave.id ? songToSave : s));
    } else {
      updated = [...songs, songToSave];
    }
    onUpdateSongs(updated);
    setEditingSong(null);
    setIsAddingNew(false);
  };

  const handleDeleteSong = (id: string) => {
    const updated = songs.filter((s) => s.id !== id);
    onUpdateSongs(updated);
    if (currentSongIndex >= updated.length) {
      setCurrentSongIndex(Math.max(0, updated.length - 1));
    }
  };

  return (
    <section id="playlist-section" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-[#B76E79] tracking-widest uppercase bg-white/70 px-4 py-1.5 rounded-full border border-[#FFDCE8] shadow-xs">
            Our Melodies ❤️
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-5xl text-[#1F2421] mt-3 font-normal">
            Songs That Remind Me Of You
          </h2>
          <p className="text-sm sm:text-base text-[#1F2421]/70 mt-2 font-light max-w-xl mx-auto">
            Every beat carries a memory, every lyric whispers your name.
          </p>
          <TulipDivider className="my-6" />
        </div>

        {/* Main Floating Spotify Inspired Glass Player */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl border border-[#FFDCE8] mb-12"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FF85A2]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Rotating Album Vinyl / Art */}
            <div className="relative group flex-shrink-0">
              <div
                className={`w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-2xl border-4 border-white transition-transform duration-700 relative flex items-center justify-center ${
                  isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''
                }`}
              >
                <img
                  src={activeSong?.albumArt || initialAppData.herProfileImage}
                  alt={activeSong?.title}
                  className="w-full h-full object-cover"
                />
                {/* Vinyl Hole Center */}
                <div className="absolute w-8 h-8 bg-white/90 rounded-full border-2 border-gray-300 shadow-inner flex items-center justify-center">
                  <Disc className="w-4 h-4 text-[#B76E79]" />
                </div>
              </div>

              {/* Floating Music Note Icon Badge */}
              <div className="absolute -bottom-2 -right-2 p-3 bg-white rounded-full shadow-lg border border-[#FFDCE8] text-[#B76E79]">
                <Music className="w-5 h-5 animate-pulse" />
              </div>
            </div>

            {/* Song Info and Play Controls */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFDCE8]/60 text-[#B76E79] text-xs font-medium mb-3">
                <TulipIcon className="w-3.5 h-3.5" />
                <span>Now Playing From Heart</span>
              </div>

              <h3 className="font-serif-heading text-2xl sm:text-3xl text-[#1F2421] font-medium leading-tight mb-1">
                {activeSong?.title}
              </h3>
              <p className="text-sm font-medium text-[#B76E79] mb-4">
                {activeSong?.artist}
              </p>

              {/* Personal Note Box */}
              {activeSong?.note && (
                <p className="text-xs sm:text-sm text-[#1F2421]/80 italic bg-white/70 p-3.5 rounded-2xl border border-[#FFDCE8]/80 mb-6 font-light leading-relaxed">
                  "{activeSong.note}"
                </p>
              )}

              {/* Progress Wave Bar */}
              <div className="w-full bg-[#FFDCE8]/40 h-1.5 rounded-full overflow-hidden mb-6">
                <motion.div
                  className="bg-gradient-to-r from-[#FF85A2] to-[#D4AF37] h-full"
                  animate={{
                    width: isPlaying ? ['0%', '100%'] : '35%',
                  }}
                  transition={{
                    duration: isPlaying ? 30 : 0,
                    repeat: isPlaying ? Infinity : 0,
                    ease: 'linear',
                  }}
                />
              </div>

              {/* Play / Pause Toggle Buttons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <button
                  onClick={() => handleTogglePlay()}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#B76E79] to-[#C5858F] text-white font-medium text-sm shadow-lg hover:shadow-xl transition transform active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-white" />
                      <span>Pause Lofi BG</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                      <span>Play Soothing Lofi BG 🎧</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => romanticAudio.playHappyBirthdayMelody()}
                  className="px-5 py-3 rounded-full bg-white text-[#B76E79] border border-[#FFDCE8] hover:bg-[#FFF0F3] font-medium text-xs shadow-md transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Music className="w-3.5 h-3.5 text-[#FF85A2]" />
                  <span>Birthday Song 🎂</span>
                </button>

                {/* External Link button if provided */}
                {activeSong?.spotifyEmbedUrl && (
                  <a
                    href={activeSong.spotifyEmbedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white text-[#1DB954] border border-gray-200 hover:bg-gray-50 shadow-xs transition"
                    title="Open in Spotify / Link"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Songs List Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-serif-heading text-xl text-[#1F2421]">
              Playlist Collection ({songs.length})
            </h4>
            <button
              onClick={() => {
                setIsAddingNew(true);
                setEditingSong({
                  id: `song-${Date.now()}`,
                  title: '',
                  artist: '',
                  albumArt: initialAppData.herProfileImage,
                  note: '',
                  spotifyEmbedUrl: ''
                });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#FFDCE8] text-xs font-medium text-[#B76E79] hover:bg-[#FFDCE8]/30 shadow-xs transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Song</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {songs.map((song, idx) => {
              const isSelected = idx === currentSongIndex;
              return (
                <div
                  key={song.id}
                  onClick={() => handleTogglePlay(idx)}
                  className={`glass-card p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 group ${
                    isSelected
                      ? 'border-[#B76E79] bg-white/90 shadow-md ring-2 ring-[#FFDCE8]'
                      : 'border-[#FFDCE8]/60 hover:bg-white/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={song.albumArt}
                      alt={song.title}
                      className="w-12 h-12 rounded-xl object-cover flex-shrink-0 shadow-xs"
                    />
                    <div className="min-w-0">
                      <p className="font-serif-heading font-medium text-sm text-[#1F2421] truncate">
                        {song.title}
                      </p>
                      <p className="text-xs text-[#B76E79] truncate">{song.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-[#FFDCE8]/50 flex items-center justify-center text-[#B76E79] group-hover:bg-[#B76E79] group-hover:text-white transition">
                      {isSelected && isPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingSong(song);
                        setIsAddingNew(false);
                      }}
                      className="p-1.5 text-gray-400 hover:text-[#B76E79] transition"
                      title="Edit Song"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteSong(song.id);
                      }}
                      className="p-1.5 text-gray-400 hover:text-red-500 transition"
                      title="Delete Song"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Edit / Add Song Modal */}
        <AnimatePresence>
          {editingSong && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-[#FFDCE8]"
              >
                <h3 className="font-serif-heading text-xl text-[#1F2421] mb-4">
                  {isAddingNew ? 'Add A New Song' : 'Edit Song Details'}
                </h3>
                <div className="space-y-3 text-left">
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">
                      Song Title
                    </label>
                    <input
                      type="text"
                      value={editingSong.title}
                      onChange={(e) => setEditingSong({ ...editingSong, title: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">
                      Artist
                    </label>
                    <input
                      type="text"
                      value={editingSong.artist}
                      onChange={(e) => setEditingSong({ ...editingSong, artist: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">
                      Album Cover Image URL or Upload
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={editingSong.albumArt}
                        onChange={(e) => setEditingSong({ ...editingSong, albumArt: e.target.value })}
                        className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                      />
                      <label className="px-3 py-2 rounded-xl bg-[#FFDCE8]/60 text-[#B76E79] hover:bg-[#FFDCE8] text-xs font-medium cursor-pointer flex items-center gap-1 transition">
                        <Camera className="w-3.5 h-3.5" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              try {
                                const compressed = await compressImageFile(file, 800, 800, 0.65);
                                setEditingSong({ ...editingSong, albumArt: compressed });
                              } catch (err) {
                                console.error('Failed to compress image:', err);
                              }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">
                      Personal Memory Note
                    </label>
                    <textarea
                      rows={2}
                      value={editingSong.note}
                      onChange={(e) => setEditingSong({ ...editingSong, note: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">
                      Spotify / YouTube / Song Link
                    </label>
                    <input
                      type="text"
                      value={editingSong.spotifyEmbedUrl || ''}
                      onChange={(e) => setEditingSong({ ...editingSong, spotifyEmbedUrl: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                      placeholder="https://open.spotify.com/track/..."
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 mt-6">
                  <button
                    onClick={() => setEditingSong(null)}
                    className="px-4 py-2 text-xs text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveSong(editingSong)}
                    className="px-5 py-2 rounded-xl bg-[#B76E79] text-white text-xs font-medium hover:bg-[#9E5762] transition shadow-xs"
                  >
                    Save Song
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
