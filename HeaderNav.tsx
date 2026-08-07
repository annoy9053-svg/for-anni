import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { AnimatePresence } from 'motion/react';
import { loadAppData, saveAppData, resetAppData, loadFromIndexedDB } from './utils/storage';
import { AppData, MemoryItem, SongItem, ReasonItem, BucketListItem } from './types';

// Components
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { FloatingHeartsAndPetals } from './components/FloatingHeartsAndPetals';
import { FloatingAudioControl } from './components/FloatingAudioControl';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { MusicPlayerWidget } from './components/MusicPlayerWidget';
import { LetterSection } from './components/LetterSection';
import { JourneySection } from './components/JourneySection';
import { ReasonsSection } from './components/ReasonsSection';
import { TulipGardenSection } from './components/TulipGardenSection';
import { WhatIfSection } from './components/WhatIfSection';
import { NotificationsSection } from './components/NotificationsSection';
import { DistanceMapSection } from './components/DistanceMapSection';
import { BucketListSection } from './components/BucketListSection';
import { CountdownSection } from './components/CountdownSection';
import { SecretHeart } from './components/SecretHeart';
import { LastGiftSection } from './components/LastGiftSection';
import { EditControls } from './components/EditControls';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [appData, setAppData] = useState<AppData>(loadAppData);

  const syncToDisk = (data: AppData) => {
    fetch('/api/save-default-data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).catch((err) => console.warn('Disk sync warning:', err));
  };

  // Hydrate from IndexedDB on startup if available & sync to workspace disk
  useEffect(() => {
    const currentLocal = loadAppData();
    syncToDisk(currentLocal);

    loadFromIndexedDB().then((idbData) => {
      if (idbData) {
        setAppData(idbData);
        syncToDisk(idbData);
      }
    }).catch(() => {});
  }, []);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Save changes whenever appData changes
  const updateData = (newData: AppData) => {
    setAppData(newData);
    saveAppData(newData);
    syncToDisk(newData);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#1F2421] relative font-sans selection:bg-[#FFDCE8] selection:text-[#B76E79]">
      {/* 1. Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Website Experience */}
      {!isLoading && (
        <>
          {/* Scroll Progress Bar */}
          <ScrollProgressBar />

          {/* Floating Petals, Hearts and Sparkles background particles */}
          <FloatingHeartsAndPetals />

          {/* Seamless Floating Lofi Audio Control Badge */}
          <FloatingAudioControl />

          {/* Top Editorial Navbar */}
          <HeaderNav
            herName={appData.herName}
            onNavigate={(id) => handleScrollToSection(id)}
          />

          {/* 2. Hero Section */}
          <HeroSection
            data={appData}
            onUpdatePhoto={(url) => updateData({ ...appData, herProfileImage: url })}
            onBeginStory={() => handleScrollToSection('playlist-section')}
          />

          {/* 3. Our Playlist & Songs That Remind Me Of You */}
          <MusicPlayerWidget
            songs={appData.playlist}
            onUpdateSongs={(songs: SongItem[]) => updateData({ ...appData, playlist: songs })}
          />

          {/* 4. Letter Section */}
          <LetterSection
            letterText={appData.letterText}
            herName={appData.herName}
            hisName={appData.hisName}
            onSaveLetter={(newText) => updateData({ ...appData, letterText: newText })}
            onScrollToJourney={() => handleScrollToSection('journey-section')}
          />

          {/* 5. Our Journey Storytelling Timeline */}
          <JourneySection
            memories={appData.memories}
            onUpdateMemories={(memories: MemoryItem[]) => updateData({ ...appData, memories })}
          />

          {/* 6. The Tulip Garden */}
          <TulipGardenSection />

          {/* 7. What If We Never Met? */}
          <WhatIfSection />

          {/* 8. My Favourite Notifications ❤️ */}
          <NotificationsSection />

          {/* 8. Reasons I Love You Flip Cards */}
          <ReasonsSection
            reasons={appData.reasons}
            onUpdateReasons={(reasons: ReasonItem[]) => updateData({ ...appData, reasons })}
          />

          {/* 7. Our Distance Map & Origins */}
          <DistanceMapSection />

          {/* 8. Things I Can't Wait To Do With You Bucket List */}
          <BucketListSection
            items={appData.bucketList}
            onUpdateItems={(bucketList: BucketListItem[]) => updateData({ ...appData, bucketList })}
          />

          {/* 9. Countdown Section */}
          <CountdownSection
            targetDateStr={appData.reunionDate}
            onSaveTargetDate={(newDate) => updateData({ ...appData, reunionDate: newDate })}
          />

          {/* 12. Secret Hidden Heart Trigger */}
          <SecretHeart />

          {/* 13. The Last Gift Grand Finale */}
          <LastGiftSection
            herName={appData.herName}
            hisName={appData.hisName}
          />

          {/* Persistent Customize Floating Panel */}
          <EditControls
            data={appData}
            onSaveData={(updated) => updateData(updated)}
            onResetData={() => {
              const res = resetAppData();
              setAppData(res);
            }}
          />
        </>
      )}
    </div>
  );
}
