import { motion } from "framer-motion";

function formatDate(dateValue) {
  return dateValue.replaceAll("-", ".");
}

function formatViews(views) {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }

  if (views >= 1000) {
    return `${Math.round(views / 1000)}K`;
  }

  return `${views}`;
}

function formatPreference(preference) {
  return String(Math.round(preference));
}

function SongThumbnail({ song, character }) {
  if (song.coverUrl) {
    return <img className="song-row-thumb-image" src={song.coverUrl} alt="" />;
  }

  return (
    <div
      className="song-row-thumb-placeholder"
      style={{
        background: `linear-gradient(135deg, ${character.color}, ${character.accentColor})`,
      }}
    >
      <span>{song.title.slice(0, 2)}</span>
    </div>
  );
}

export default function SongRow({
  song,
  index,
  arcOffset = 0,
  edgeOpacity = 1,
  character,
  showVocaloids = false,
  selected,
  previewed,
  compactSelection = false,
  onClick,
  onDoubleClick,
  onMouseEnter,
  onMouseLeave,
}) {
  const lifted = selected && !compactSelection;
  const activeX = arcOffset + (lifted ? 12 : previewed ? 10 : 0);
  const activeScale = lifted ? 1.06 : previewed ? 1.1 : 1;

  return (
    <motion.button
      type="button"
      layout={!compactSelection}
      className={`song-row ${selected ? "is-selected" : ""} ${previewed ? "is-previewed" : ""}`}
      style={{
        "--song-color": character.color,
        "--song-accent": character.accentColor,
      }}
      initial={{
        opacity: selected ? 1 : edgeOpacity,
        x: activeX,
        scale: activeScale,
        rotate: 0,
      }}
      animate={{
        opacity: selected ? 1 : edgeOpacity,
        x: activeX,
        scale: activeScale,
        rotate: 0,
      }}
      whileHover={compactSelection ? undefined : { scale: selected ? 1.12 : 1.14 }}
      transition={
        compactSelection
          ? { duration: 0.08, ease: "linear" }
          : {
              layout: { type: "spring", stiffness: 300, damping: 34, mass: 0.82 },
              type: "spring",
              stiffness: 360,
              damping: 34,
              mass: 0.82,
            }
      }
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      onFocus={onMouseEnter}
      onBlur={onMouseLeave}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onPointerEnter={onMouseEnter}
      onPointerLeave={onMouseLeave}
    >
      {selected && <span className="song-row-heart" aria-hidden="true" />}
      <span className="song-row-index">{String(index + 1).padStart(2, "0")}</span>
      <SongThumbnail song={song} character={character} />
      <span className="song-row-main">
        <span className="song-row-title">{song.title}</span>
        <span className="song-row-meta">
          {song.producer}
          {showVocaloids && song.vocaloidLabel && <b className="song-row-vocaloids">{song.vocaloidLabel}</b>}
          <b>{formatDate(song.publishDate)}</b> <b>{formatViews(song.views)} views</b>
        </span>
      </span>
      <span className="song-score-badge">
        <span>{formatPreference(song.preference)}</span>
      </span>
    </motion.button>
  );
}
