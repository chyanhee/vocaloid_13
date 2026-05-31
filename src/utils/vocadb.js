const VOCADB_API_BASE = "https://vocadb.net/api";
const COVER_CACHE_PREFIX = "vocadb-cover:";

function getSongCacheId(song) {
  return song.vocadbId ? `vocadb-${song.vocadbId}` : `${song.id || song.title}::${song.producer}`;
}

function getCacheKey(song) {
  return `${COVER_CACHE_PREFIX}${String(getSongCacheId(song)).toLowerCase()}`;
}

function getLargestPictureUrl(mainPicture) {
  if (!mainPicture) {
    return null;
  }

  return mainPicture.urlOriginal || mainPicture.urlThumb || mainPicture.urlSmallThumb || mainPicture.urlTinyThumb || null;
}

function getCachedCover(song) {
  try {
    const rawValue = localStorage.getItem(getCacheKey(song));
    if (!rawValue) {
      return undefined;
    }

    const parsed = JSON.parse(rawValue);
    return parsed?.coverUrl ?? null;
  } catch {
    return undefined;
  }
}

function setCachedCover(song, coverUrl) {
  try {
    localStorage.setItem(
      getCacheKey(song),
      JSON.stringify({
        coverUrl,
        cachedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Cache failure should never affect the menu.
  }
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

async function getVocaDbSongDetails(song) {
  if (!song.vocadbId) {
    return null;
  }

  const url = `${VOCADB_API_BASE}/songs/${song.vocadbId}?fields=MainPicture,Artists,Names,PVs&lang=Romaji`;
  return fetchJson(url);
}

export async function searchVocaDbSong(song) {
  const query = encodeURIComponent(song.vocadbQuery || `${song.title} ${song.producer}`);
  const url = `${VOCADB_API_BASE}/songs?query=${query}&fields=MainPicture,Artists,PVs&nameMatchMode=Auto&lang=Romaji&maxEntries=5`;

  const data = await fetchJson(url);
  return Array.isArray(data?.items) ? data.items : [];
}

export async function getBestCoverFromVocaDb(song) {
  const cachedCover = getCachedCover(song);
  if (cachedCover !== undefined) {
    return cachedCover;
  }

  try {
    const details = await getVocaDbSongDetails(song);
    const directCoverUrl = getLargestPictureUrl(details?.mainPicture);
    const results = directCoverUrl ? [] : await searchVocaDbSong(song);
    const coverUrl = directCoverUrl || results.map((result) => getLargestPictureUrl(result.mainPicture)).find(Boolean) || null;
    setCachedCover(song, coverUrl);
    return coverUrl;
  } catch (error) {
    console.warn("Could not fetch VocaDB cover", song.title, error);
    return null;
  }
}

export async function hydrateSongCovers(songList) {
  const hydratedSongs = await Promise.all(
    songList.map(async (song) => ({
      ...song,
      coverUrl: song.coverUrl || (await getBestCoverFromVocaDb(song)) || "",
    }))
  );

  return hydratedSongs;
}
