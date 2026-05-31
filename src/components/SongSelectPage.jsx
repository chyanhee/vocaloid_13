import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { characters } from "../data/characters.js";
import { songLyricsByVocaDbId } from "../data/songLyrics.js";
import { songsByVocaloid } from "../data/songsByVocaloid.js";
import { hydrateSongCovers } from "../utils/vocadb.js";
import SongCoverStage from "./SongCoverStage.jsx";
import SongLyricsCard from "./SongLyricsCard.jsx";
import SongRow from "./SongRow.jsx";
import SortTabs, { getSortLabel, sortModes } from "./SortTabs.jsx";

function pickValue(source, keys, fallback = "") {
  const key = keys.find((candidate) => source?.[candidate] !== undefined && source?.[candidate] !== null);
  return key ? source[key] : fallback;
}

function toNumber(value, fallback = 0) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value.replaceAll(",", ""));
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  return fallback;
}

function makeSongId(song, index, characterId) {
  const rawId = pickValue(song, ["id", "songId", "slug"]);
  if (rawId) {
    return String(rawId);
  }

  const title = pickValue(song, ["title", "name", "songTitle"], `song-${index + 1}`);
  return `${characterId}-${title}-${index}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const vocaloidNameById = new Map(characters.map((character) => [character.id, character.displayName]));

function normalizeSong(song, index, characterId) {
  const title = pickValue(song, ["title", "name", "songTitle"], "Untitled Song");
  const producer = pickValue(song, ["producer", "artist", "artists", "producerName", "musicProducer"], "Unknown Producer");
  const publishDate = pickValue(song, ["publishDate", "publishedAt", "publishedDate", "releaseDate", "date"], "1970-01-01");
  const views = toNumber(pickValue(song, ["views", "viewCount", "totalViews", "niconicoViews", "youtubeViews"], 0));
  const preference = toNumber(pickValue(song, ["preference", "preferenceScore", "score", "rating"], 0));
  const coverUrl = pickValue(song, ["coverUrl", "cover", "thumbnailUrl", "imageUrl", "artworkUrl"], "");
  const vocadbId = pickValue(song, ["vocadbId", "vocaDbId"], null);
  const localLyrics = songLyricsByVocaDbId[String(vocadbId)] || null;
  const vocaloids = Array.isArray(song.vocaloids) ? song.vocaloids : [characterId];
  const vocaloidNames = vocaloids.map((vocaloidId) => vocaloidNameById.get(vocaloidId)).filter(Boolean);

  return {
    ...song,
    id: makeSongId(song, index, characterId),
    title: String(title),
    producer: Array.isArray(producer) ? producer.join(", ") : String(producer),
    vocaloids,
    vocaloidLabel: vocaloidNames.length ? `Feat. ${vocaloidNames.join(", ")}` : "",
    preference,
    publishDate: String(publishDate),
    views,
    vocadbQuery: pickValue(song, ["vocadbQuery"], `${title} ${producer}`),
    coverUrl: coverUrl || "",
    vocadbId,
    lyrics: localLyrics
      ? {
          text: localLyrics.original || "",
          koreanText: localLyrics.korean || "",
          source: "Local Excel",
        }
      : null,
    lyricsStatus: localLyrics?.original ? "ready" : "missing",
  };
}

const allSongsCharacter = {
  id: "all",
  displayName: "All Songs",
  japaneseName: "",
  color: "#35e3ff",
  accentColor: "#ff35a8",
};

function getAllSongs() {
  const songsById = new Map();

  Object.entries(songsByVocaloid).forEach(([sourceCharacterId, songs]) => {
    songs.forEach((song) => {
      const key = String(song.vocadbId || song.id);
      const existingSong = songsById.get(key);

      if (existingSong) {
        songsById.set(key, {
          ...existingSong,
          vocaloids: Array.from(new Set([...(existingSong.vocaloids || []), ...(song.vocaloids || [sourceCharacterId])])),
        });
        return;
      }

      songsById.set(key, {
        ...song,
        vocaloids: Array.isArray(song.vocaloids) ? song.vocaloids : [sourceCharacterId],
      });
    });
  });

  return Array.from(songsById.values());
}

function compareSongs(sortMode) {
  return (a, b) => {
    if (sortMode === "date") {
      return new Date(b.publishDate) - new Date(a.publishDate);
    }

    if (sortMode === "views") {
      return b.views - a.views;
    }

    return b.preference - a.preference;
  };
}

export default function SongSelectPage({ characterId, onBack }) {
  const isAllSongs = characterId === "all";
  const character = isAllSongs ? allSongsCharacter : characters.find((item) => item.id === characterId) || characters[0];
  const baseSongs = useMemo(
    () => (isAllSongs ? getAllSongs() : songsByVocaloid[characterId] || []).map((song, index) => normalizeSong(song, index, characterId)),
    [characterId, isAllSongs]
  );
  const [songList, setSongList] = useState(baseSongs);
  const [selectedSongId, setSelectedSongId] = useState(baseSongs[0]?.id);
  const [previewedSongId, setPreviewedSongId] = useState(null);
  const [lyricsCardSongId, setLyricsCardSongId] = useState(null);
  const [sortMode, setSortMode] = useState("preference");
  const [showSortSignal, setShowSortSignal] = useState(true);
  const [isRandomSelecting, setIsRandomSelecting] = useState(false);
  const wheelDeltaRef = useRef(0);
  const scrollStepQueueRef = useRef(0);
  const scrollStepTimerRef = useRef(null);
  const randomTimersRef = useRef([]);
  const randomRunIdRef = useRef(0);

  useEffect(() => {
    setSongList(baseSongs);
    setSelectedSongId(baseSongs[0]?.id);
    setPreviewedSongId(null);
    setLyricsCardSongId(null);
  }, [baseSongs]);

  const sortedSongs = useMemo(() => [...songList].sort(compareSongs(sortMode)), [songList, sortMode]);
  const selectedIndex = Math.max(
    0,
    sortedSongs.findIndex((song) => song.id === selectedSongId)
  );
  const selectedSong = sortedSongs[selectedIndex] || sortedSongs[0];
  const visibleWindowStart = Math.max(0, Math.min(selectedIndex - 4, Math.max(0, sortedSongs.length - 9)));
  const visibleSongs = sortedSongs.slice(visibleWindowStart, visibleWindowStart + 9);
  const hasSongsAbove = visibleWindowStart > 0;
  const hasSongsBelow = visibleWindowStart + visibleSongs.length < sortedSongs.length;
  const activeLyricsSong = sortedSongs.find((song) => song.id === lyricsCardSongId) || null;
  const visibleSongIds = visibleSongs.map((song) => song.id).join("|");

  const clearRandomTimers = useCallback(() => {
    randomRunIdRef.current += 1;
    randomTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    randomTimersRef.current = [];
  }, []);

  const clearScrollSteps = useCallback(() => {
    wheelDeltaRef.current = 0;
    scrollStepQueueRef.current = 0;

    if (scrollStepTimerRef.current) {
      window.clearTimeout(scrollStepTimerRef.current);
      scrollStepTimerRef.current = null;
    }

  }, []);

  useEffect(() => {
    clearRandomTimers();
    clearScrollSteps();
    setIsRandomSelecting(false);
  }, [baseSongs, clearRandomTimers, clearScrollSteps]);

  useEffect(() => {
    const songsNeedingCovers = visibleSongs.filter((song) => !song.coverUrl);
    if (!songsNeedingCovers.length) {
      return undefined;
    }

    let cancelled = false;
    hydrateSongCovers(songsNeedingCovers).then((hydratedSongs) => {
      if (cancelled) {
        return;
      }

      const hydratedById = new Map(hydratedSongs.map((song) => [song.id, song]));
      setSongList((currentSongs) =>
        currentSongs.map((song) => {
          const hydratedSong = hydratedById.get(song.id);
          return hydratedSong ? { ...song, coverUrl: hydratedSong.coverUrl } : song;
        })
      );
    });

    return () => {
      cancelled = true;
    };
  }, [visibleSongIds]);

  const setSortModeWithSignal = useCallback((mode) => {
    if (isRandomSelecting) {
      return;
    }

    setSortMode(mode);
    setShowSortSignal(false);
    window.requestAnimationFrame(() => setShowSortSignal(true));
  }, [isRandomSelecting]);

  const cycleSortMode = useCallback(() => {
    const nextIndex = (sortModes.indexOf(sortMode) + 1) % sortModes.length;
    setSortModeWithSignal(sortModes[nextIndex]);
  }, [setSortModeWithSignal, sortMode]);

  const startRandomSelect = useCallback(() => {
    if (!isAllSongs || isRandomSelecting || randomTimersRef.current.length || sortedSongs.length < 2) {
      return;
    }

    clearRandomTimers();
    clearScrollSteps();
    const runId = randomRunIdRef.current;
    setLyricsCardSongId(null);
    setPreviewedSongId(null);
    setIsRandomSelecting(true);

    const finalIndex = Math.floor(Math.random() * sortedSongs.length);
    const spinSteps = 34 + Math.floor(Math.random() * 12);
    let elapsed = 0;

    Array.from({ length: spinSteps }).forEach((_, step) => {
      const progress = step / Math.max(1, spinSteps - 1);
      const delay = 38 + Math.round(progress ** 2.2 * 155);
      elapsed += delay;

      const timerId = window.setTimeout(() => {
        if (runId !== randomRunIdRef.current) {
          return;
        }

        const songIndex = step === spinSteps - 1 ? finalIndex : (selectedIndex + step + 1) % sortedSongs.length;
        setSelectedSongId(sortedSongs[songIndex].id);

        if (step === spinSteps - 1) {
          setIsRandomSelecting(false);
          randomTimersRef.current = [];
        }
      }, elapsed);

      randomTimersRef.current.push(timerId);
    });
  }, [clearRandomTimers, clearScrollSteps, isAllSongs, isRandomSelecting, selectedIndex, sortedSongs]);

  const selectOffset = useCallback(
    (direction) => {
      if (isRandomSelecting || !sortedSongs.length) {
        return;
      }

      setSelectedSongId((currentSongId) => {
        const currentIndex = Math.max(
          0,
          sortedSongs.findIndex((song) => song.id === currentSongId)
        );
        const nextIndex = (currentIndex + direction + sortedSongs.length) % sortedSongs.length;
        return sortedSongs[nextIndex].id;
      });
      setPreviewedSongId(null);
    },
    [isRandomSelecting, sortedSongs]
  );

  const drainScrollQueue = useCallback(() => {
    if (scrollStepTimerRef.current) {
      return;
    }

    const runNextStep = () => {
      if (!scrollStepQueueRef.current || isRandomSelecting) {
        scrollStepTimerRef.current = null;
        return;
      }

      const direction = scrollStepQueueRef.current > 0 ? 1 : -1;
      scrollStepQueueRef.current -= direction;
      selectOffset(direction);

      scrollStepTimerRef.current = window.setTimeout(() => {
        scrollStepTimerRef.current = null;
        runNextStep();
      }, 54);
    };

    runNextStep();
  }, [isRandomSelecting, selectOffset]);

  const openLyricsCard = useCallback(
    (song) => {
      if (isRandomSelecting) {
        return;
      }

      setSelectedSongId(song.id);
      setLyricsCardSongId(song.id);
    },
    [isRandomSelecting]
  );

  const handleSongWheel = useCallback(
    (event) => {
      event.preventDefault();

      if (isRandomSelecting) {
        return;
      }

      wheelDeltaRef.current += event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;

      const stepSize = 42;

      while (Math.abs(wheelDeltaRef.current) >= stepSize && Math.abs(scrollStepQueueRef.current) < 8) {
        const direction = wheelDeltaRef.current > 0 ? 1 : -1;

        if (scrollStepQueueRef.current && Math.sign(scrollStepQueueRef.current) !== direction) {
          scrollStepQueueRef.current = 0;
        }

        scrollStepQueueRef.current += direction;
        wheelDeltaRef.current -= direction * stepSize;
      }

      drainScrollQueue();
    },
    [drainScrollQueue, isRandomSelecting]
  );

  useEffect(
    () => () => {
      clearRandomTimers();
      clearScrollSteps();
    },
    [clearRandomTimers, clearScrollSteps]
  );

  const openSongLater = useCallback(() => {
    if (selectedSong && !isRandomSelecting) {
      setLyricsCardSongId(selectedSong.id);
    }
  }, [isRandomSelecting, selectedSong]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (lyricsCardSongId) {
          setLyricsCardSongId(null);
          return;
        }

        onBack();
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        selectOffset(1);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        selectOffset(-1);
      }

      if (event.key === "Enter") {
        event.preventDefault();
        openSongLater();
      }

      if (event.key.toLowerCase() === "t") {
        event.preventDefault();
        if (isRandomSelecting) {
          return;
        }

        cycleSortMode();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cycleSortMode, isRandomSelecting, lyricsCardSongId, onBack, openSongLater, selectOffset]);

  return (
    <main
      className="song-select-screen relative h-screen w-screen min-w-[1180px] overflow-hidden font-['Arial','Noto_Sans_KR',sans-serif] text-white"
      style={{
        "--song-screen-color": character.color,
        "--song-screen-accent": character.accentColor,
      }}
    >
      <motion.div
        className="song-bg absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="song-bg-cover" style={{ backgroundImage: selectedSong?.coverUrl ? `url(${selectedSong.coverUrl})` : "none" }} />
        <div className="song-bg-grid" />
        <div className="song-bg-prism song-bg-prism-a" />
        <div className="song-bg-prism song-bg-prism-b" />
      </motion.div>

      <header className="absolute left-7 right-7 top-5 z-30 flex items-start justify-between">
        <div>
          <motion.div
            className="song-header-title"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span>{character.displayName}</span>
            {character.japaneseName && <b>{character.japaneseName}</b>}
          </motion.div>
          <AnimatePresence mode="wait">
            {showSortSignal && (
              <motion.p
                className="song-sort-signal"
                key={sortMode}
                initial={{ opacity: 0, x: -18, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: 16, filter: "blur(4px)" }}
                transition={{ duration: 0.18 }}
              >
                SORT: {sortMode === "date" ? "DATE" : sortMode.toUpperCase()}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <div className="song-header-actions">
          {isAllSongs && (
            <button
              type="button"
              className={`song-random-button ${isRandomSelecting ? "is-spinning" : ""}`}
              disabled={isRandomSelecting || sortedSongs.length < 2}
              onClick={startRandomSelect}
            >
              {isRandomSelecting ? "Selecting..." : "Random Select"}
            </button>
          )}
          <SortTabs sortMode={sortMode} onSortChange={setSortModeWithSignal} />
        </div>
      </header>

      <section
        className="absolute bottom-[5.85rem] left-28 top-[6rem] z-20 w-[55%]"
        onWheel={handleSongWheel}
      >
        <motion.div
          layout
          className={`song-row-window flex h-full flex-col justify-center gap-[0.42rem] ${
            isRandomSelecting ? "is-compact-selecting is-randomizing" : ""
          } ${
            hasSongsAbove ? "has-top-fade" : ""
          } ${hasSongsBelow ? "has-bottom-fade" : ""}`}
        >
          {visibleSongs.map((song, index) => {
            const selected = song.id === selectedSong?.id;
            const previewed = song.id === previewedSongId && !selected;
            const displayIndex = visibleWindowStart + index;
            const visibleProgress = index / Math.max(1, visibleSongs.length - 1);
            const edgeFadeTop = hasSongsAbove && index < 2 ? 0.34 + index * 0.33 : 1;
            const distanceFromBottom = visibleSongs.length - 1 - index;
            const edgeFadeBottom = hasSongsBelow && distanceFromBottom < 2 ? 0.34 + distanceFromBottom * 0.33 : 1;

            return (
              <SongRow
                arcOffset={Math.round(Math.sin(visibleProgress * Math.PI) * -34)}
                character={character}
                edgeOpacity={Math.min(edgeFadeTop, edgeFadeBottom)}
                index={displayIndex}
                key={song.id}
                showVocaloids={isAllSongs}
                song={song}
                selected={selected}
                previewed={previewed}
                compactSelection={isRandomSelecting}
                onClick={() => openLyricsCard(song)}
                onDoubleClick={() => openLyricsCard(song)}
                onMouseEnter={() => setPreviewedSongId(song.id)}
                onMouseLeave={() => setPreviewedSongId(null)}
              />
            );
          })}
        </motion.div>
      </section>

      {selectedSong && <SongCoverStage song={selectedSong} character={character} showVocaloids={isAllSongs} />}

      <AnimatePresence>
        {activeLyricsSong && (
          <SongLyricsCard
            song={activeLyricsSong}
            character={character}
            onClose={() => setLyricsCardSongId(null)}
          />
        )}
      </AnimatePresence>

      <motion.section
        className="song-control-bar absolute bottom-0 left-0 right-0 z-40"
        initial={{ y: 120 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.28, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="h-6 bg-black/40 backdrop-blur-sm" />
        <div className="relative flex h-[5.15rem] items-center overflow-hidden px-8">
          <div className="song-control-sheen" />
          <button type="button" className="song-back-button" onClick={onBack}>
            Back
          </button>
          <h1 className="ml-6 text-5xl font-black uppercase tracking-normal drop-shadow-[0_4px_0_rgba(0,0,0,0.45)]">
            SONG SELECT
          </h1>
          <div className="ml-auto flex items-center gap-3">
            <kbd className="hint-key song-hint-key">Esc</kbd>
            <span className="hint-label">Back</span>
            <kbd className="hint-key song-hint-key">T</kbd>
            <span className="hint-label">{getSortLabel(sortMode)}</span>
            <kbd className="hint-key song-hint-key">Enter</kbd>
            <span className="hint-label">Select</span>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
