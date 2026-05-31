import { motion } from "framer-motion";

const sortLabels = {
  preference: "Preference",
  date: "Post Date",
  views: "Views",
};

export const sortModes = ["preference", "date", "views"];

export function getSortLabel(sortMode) {
  return sortLabels[sortMode] || sortLabels.preference;
}

export default function SortTabs({ sortMode, onSortChange }) {
  return (
    <div className="song-sort-tabs flex items-center gap-2">
      <span className="song-sort-caption">Sort</span>
      {sortModes.map((mode) => (
        <motion.button
          type="button"
          className={`song-sort-tab ${sortMode === mode ? "is-active" : ""}`}
          onClick={() => onSortChange(mode)}
          whileTap={{ scale: 0.96 }}
          key={mode}
        >
          {sortLabels[mode]}
        </motion.button>
      ))}
    </div>
  );
}
