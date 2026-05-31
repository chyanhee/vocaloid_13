import json
import sys
from pathlib import Path

import pandas as pd

DEFAULT_SOURCE = Path(r"C:\Users\박수빈\Downloads\vocaro_with_japanese_original (3).xlsx")
OUTPUT = Path(__file__).resolve().parents[1] / "src" / "data" / "songLyrics.js"


def clean_text(value):
    if pd.isna(value):
        return ""
    text = str(value).replace("\r\n", "\n").replace("\r", "\n").strip()
    return "" if text == "가사 표를 찾지 못함" else text


def clean_id(value):
    if pd.isna(value):
        return ""
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).replace(".0", "").strip()


def main():
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_SOURCE
    df = pd.read_excel(source)
    lyrics_by_id = {}

    for _, row in df.iterrows():
        vocadb_id = clean_id(row.get("id"))
        original = clean_text(row.get("japanese_original_lyrics"))
        korean = clean_text(row.get("korean_translation_only"))

        if not vocadb_id or not (original or korean):
            continue

        lyrics_by_id[vocadb_id] = {
            "title": clean_text(row.get("name")),
            "nicoUrl": clean_text(row.get("nico_url")),
            "original": original,
            "korean": korean,
        }

    OUTPUT.write_text(
        "// Generated from vocaro_with_japanese_original (3).xlsx.\n"
        "// Run scripts/import_lyrics_from_excel.py again when the workbook changes.\n"
        f"export const songLyricsByVocaDbId = {json.dumps(lyrics_by_id, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )

    print(f"Wrote {len(lyrics_by_id)} lyric entries to {OUTPUT}")


if __name__ == "__main__":
    main()
