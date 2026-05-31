import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const songsPath = path.join(projectRoot, "src", "data", "songsByVocaloid.js");
const NICONICO_THUMB_API = "https://ext.nicovideo.jp/api/getthumbinfo";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function extractNicoId(url) {
  const match = String(url || "").match(/(?:watch\/|nico\.ms\/)?((?:sm|nm|so)\d+)/i);
  return match?.[1] || "";
}

function getXmlValue(xml, tagName) {
  const match = xml.match(new RegExp(`<${tagName}>([^<]*)</${tagName}>`));
  return match?.[1] || "";
}

async function fetchNicoViews(nicoId, attempt = 1) {
  const response = await fetch(`${NICONICO_THUMB_API}/${nicoId}`, {
    headers: {
      "User-Agent": "vocaloid-signal-map-view-updater/1.0",
    },
  });

  if (!response.ok) {
    throw new Error(`${nicoId}: HTTP ${response.status}`);
  }

  const xml = await response.text();
  if (!xml.includes('status="ok"')) {
    throw new Error(`${nicoId}: ${getXmlValue(xml, "code") || "NicoNico response was not ok"}`);
  }

  const views = Number(getXmlValue(xml, "view_counter"));
  if (!Number.isFinite(views)) {
    throw new Error(`${nicoId}: missing view_counter`);
  }

  if (attempt > 1) {
    console.log(`Recovered ${nicoId} on attempt ${attempt}`);
  }

  return views;
}

async function fetchWithRetry(nicoId) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await fetchNicoViews(nicoId, attempt);
    } catch (error) {
      if (attempt === 3) {
        throw error;
      }

      await sleep(500 * attempt);
    }
  }

  return null;
}

async function mapLimit(items, limit, worker) {
  const results = [];
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await worker(items[index], index);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, runWorker));
  return results;
}

async function loadSongsByVocaloid() {
  const source = await fs.readFile(songsPath, "utf8");
  const moduleSource = source.replace("export const songsByVocaloid =", "export default");
  const dataUrl = `data:text/javascript;base64,${Buffer.from(moduleSource).toString("base64")}`;
  const module = await import(dataUrl);
  return module.default;
}

async function main() {
  const songsByVocaloid = await loadSongsByVocaloid();
  const nicoIds = [
    ...new Set(
      Object.values(songsByVocaloid)
        .flat()
        .map((song) => extractNicoId(song.nicoUrl))
        .filter(Boolean)
    ),
  ];
  const viewsByNicoId = new Map();
  const failures = [];

  console.log(`Fetching NicoNico views for ${nicoIds.length} videos...`);

  await mapLimit(nicoIds, 4, async (nicoId, index) => {
    await sleep(index * 80);

    try {
      const views = await fetchWithRetry(nicoId);
      viewsByNicoId.set(nicoId, views);
      return { nicoId, views };
    } catch (error) {
      failures.push(`${nicoId}: ${error.message}`);
      return { nicoId, error };
    }
  });

  let changedCount = 0;

  Object.values(songsByVocaloid).forEach((songs) => {
    songs.forEach((song) => {
      const nicoId = extractNicoId(song.nicoUrl);
      const updatedViews = viewsByNicoId.get(nicoId);
      if (Number.isFinite(updatedViews) && song.views !== updatedViews) {
        song.views = updatedViews;
        changedCount += 1;
      }
    });
  });

  const output = `// Generated from vocadb_niconico_over_5million.xlsx.\n// NicoNico view counts can be refreshed with scripts/update_niconico_views.mjs.\nexport const songsByVocaloid = ${JSON.stringify(songsByVocaloid, null, 2)};\n`;
  await fs.writeFile(songsPath, output, "utf8");

  console.log(`Updated ${changedCount} song entries.`);
  if (failures.length) {
    console.log(`Failed to update ${failures.length} videos:`);
    failures.forEach((failure) => console.log(`- ${failure}`));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
