import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function getOriginalLines(song) {
  return (song.lyrics?.text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function getKoreanLines(song) {
  return (song.lyrics?.koreanText || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function LyricsBody({ song, mode }) {
  const originalLines = getOriginalLines(song);
  const koreanLines = getKoreanLines(song);

  if (song.lyricsStatus === "missing" || !originalLines.length) {
    return <p className="lyrics-card-empty">No local lyrics found for this track yet.</p>;
  }

  if (mode === "ko") {
    if (!koreanLines.length) {
      return <p className="lyrics-card-empty">No Korean translation found for this track yet.</p>;
    }

    return (
      <div className="lyrics-card-lines">
        {koreanLines.map((line, index) => (
          <p key={`${song.id}-ko-${index}`}>{line}</p>
        ))}
      </div>
    );
  }

  return (
    <div className="lyrics-card-lines">
      {originalLines.map((line, index) => (
        <p key={`${song.id}-ja-${index}`}>{line}</p>
      ))}
    </div>
  );
}

export default function SongLyricsCard({ song, character, onClose }) {
  const [mode, setMode] = useState("ja");

  useEffect(() => {
    setMode("ja");
  }, [song?.id]);

  if (!song) {
    return null;
  }

  return (
    <motion.aside
      className="song-lyrics-card"
      style={{
        "--song-color": character.color,
        "--song-accent": character.accentColor,
      }}
      initial={{ opacity: 0, y: 24, scale: 0.96, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 18, scale: 0.97, filter: "blur(4px)" }}
      transition={{ duration: 0.22 }}
    >
      <div className="lyrics-card-header">
        <div>
          <p>LYRICS</p>
          <h3>{song.title}</h3>
        </div>
        <button type="button" className="lyrics-card-close" onClick={onClose} aria-label="Close lyrics">
          X
        </button>
      </div>

      <div className="lyrics-card-tabs" role="tablist" aria-label="Lyrics language">
        <button type="button" className={mode === "ja" ? "is-active" : ""} onClick={() => setMode("ja")}>
          Original
        </button>
        <button type="button" className={mode === "ko" ? "is-active" : ""} onClick={() => setMode("ko")}>
          Korean
        </button>
      </div>

      <div className="lyrics-card-scroll">
        <LyricsBody song={song} mode={mode} />
      </div>
    </motion.aside>
  );
}
