# VOCALOID Signal Map Prototype

이 프로젝트는 VOCALOID 캐릭터와 곡 데이터를 아카이빙하기 위한 React + Vite 단일 페이지 프로토타입입니다. 밝은 일본 리듬게임 메뉴 화면의 구조와 감각을 참고했지만, 공식 Project DIVA/SEGA/Crypton 에셋, 로고, UI 그래픽, 폰트는 사용하지 않았습니다. 모든 UI는 CSS, Tailwind, Framer Motion, 로컬 데이터 기반으로 만든 오리지널 프로토타입입니다.

## 현재 프로젝트 위치

```txt
C:\Users\박수빈\Documents\Codex\2026-05-20\create-a-react-vite-single-page
```

## 실행 방법

```bash
npm install
npm run dev
```

로컬 주소:

```txt
http://127.0.0.1:5173/
```

프로덕션 빌드:

```bash
npm run build
```

Vercel 배포 시 Vite entry point는 다음 구조여야 합니다.

```html
<script type="module" src="/src/main.jsx"></script>
```

`src/main.jsx`는 존재하며 `App.jsx`와 `index.css`를 import합니다.

## 기술 스택

- React
- Vite
- Tailwind CSS
- Framer Motion
- Local data only
- No backend
- VocaDB public API cover lookup with localStorage cache

## 화면 구성

현재 앱은 React state만으로 두 화면을 전환합니다. React Router는 사용하지 않았습니다.

파일:

```txt
src/App.jsx
```

상태:

- `character-select`
- `song-select`
- `selectedCharacterId`

### 1. Voice Select

파일:

```txt
src/components/CharacterSelectPage.jsx
src/components/MenuButton.jsx
src/components/CharacterStage.jsx
src/components/GeometricBackground.jsx
```

기능:

- VOCALOID 8명 선택 화면
- 캐릭터 목록은 오른쪽 캐릭터 영역을 향해 곡선형으로 배치
- hover 시 오른쪽 캐릭터 프리뷰 변경
- hover 시 인덱스가 빠르게 확대되고 glow 강조
- 클릭 또는 Enter로 Song Select 진입
- ArrowUp / ArrowDown으로 선택 이동
- 오른쪽 숫자는 `01~08`이 아니라 해당 캐릭터에 포함된 실제 곡 수 표시
- 캐릭터 이미지는 `/public/characters/` 경로 사용
- 이미지가 없으면 CSS placeholder silhouette/card 표시

캐릭터 이미지 경로:

```txt
/characters/miku.png
/characters/rin.png
/characters/len.png
/characters/luka.png
/characters/gumi.png
/characters/teto.png
/characters/ia.png
/characters/flower.png
```

### 2. Song Select

파일:

```txt
src/components/SongSelectPage.jsx
src/components/SongRow.jsx
src/components/SongCoverStage.jsx
src/components/SortTabs.jsx
```

기능:

- 선택된 VOCALOID의 곡 목록 화면
- 왼쪽: 곡 인덱스 리스트
- 오른쪽: 앨범/커버 카드와 곡 정보
- Bottom: 파란/navy 컨트롤 바
- ArrowUp / ArrowDown으로 곡 선택
- 인덱스 영역에서 마우스 휠로 곡 선택 이동
- T 키로 정렬 모드 순환
- Esc 또는 `돌아가기` 버튼으로 Voice Select 복귀
- Enter는 현재 `console.log("open song detail later", selectedSong)` placeholder
- hover 시 곡 프리뷰와 강조
- 긴 목록은 현재 선택곡 주변 일부만 표시하며 위아래 fade로 더 많은 곡이 있음을 표현
- 곡 리스트는 앨범 커버 영역을 중심으로 한 곡선형 배치
- 10,000,000 views 이상 곡은 왕관 아이콘과 `VOCALOID 神話入り (10 million views)` 배지 표시

정렬:

- Preference
- Publish date
- Views

주의:

- 현재 Excel 데이터에는 `preference` 값이 없어서 기본값 `0`입니다.
- 나중에 Excel/JS 데이터에 `preference`, `preferenceScore`, `score`, `rating` 중 하나를 추가하면 기존 정규화 로직이 읽을 수 있게 되어 있습니다.

## 데이터 구조

### Characters

파일:

```txt
src/data/characters.js
```

캐릭터 id:

```txt
miku
rin
len
luka
gumi
teto
ia
flower
```

### Songs

현재 실제 곡 데이터:

```txt
src/data/songsByVocaloid.js
```

사용 방식:

```js
songsByVocaloid[characterId] || []
```

Excel 원본:

```txt
C:\Users\박수빈\Documents\카카오톡 받은 파일\vocadb_niconico_over_5million.xlsx
```

Excel 컬럼 매핑:

- `id` -> `vocadbId`
- `name` -> `title`
- `artistString` -> `producer`, `vocadbQuery`
- `publishDate` -> `publishDate`
- `nico_view` -> `views`
- `nico_url` -> `nicoUrl`
- `tags` -> 현재 UI에는 직접 사용하지 않음

자동 분류 기준:

- `artistString` 안의 `初音ミク`, `鏡音リン`, `鏡音レン`, `巡音ルカ`, `GUMI`, `重音テト`, `IA`, `v flower` 등 표기를 감지해 그룹화
- 듀엣/복수 보컬 곡은 여러 캐릭터 그룹에 중복 포함될 수 있음

현재 분류된 곡 수:

- miku: 58
- rin: 8
- len: 9
- luka: 5
- gumi: 19
- teto: 3
- ia: 7
- flower: 5

Excel에서 JS 데이터 생성 스크립트:

```txt
scripts/generate_songs_by_vocaloid.py
```

## VocaDB Cover Fetch

파일:

```txt
src/utils/vocadb.js
```

구현된 함수:

- `searchVocaDbSong(song)`
- `getBestCoverFromVocaDb(song)`
- `hydrateSongCovers(songList)`

동작:

- VocaDB public API로 곡 검색
- `MainPicture`, `Artists`, `PVs` 필드 요청
- 가능한 이미지 필드 중 큰 이미지를 우선 사용
  - `mainPicture.urlOriginal`
  - `mainPicture.urlThumb`
  - `mainPicture.urlSmallThumb`
  - `mainPicture.urlTinyThumb`
- 실패하면 null 반환 후 UI는 placeholder cover 유지
- localStorage cache 사용
- visible song window 주변 곡만 cover hydrate해서 과도한 요청을 피함

## 현재 디자인 방향

전체 분위기:

- 밝은 cyan/teal geometric background
- 리듬게임 character select / song select UI 감각
- 흰색 slanted parallelogram panels
- 강한 shadow, glow, accent strip
- magenta Voice Select bar
- navy Song Select bar
- CSS clip-path 기반 각진 UI
- 공식 게임 로고/아이콘/폰트/텍스처는 사용하지 않음

주요 CSS:

```txt
src/index.css
```

포함 내용:

- slanted panels
- geometric background
- hover/selected glow
- cover placeholder graphics
- song list fade mask
- character/song index curve layout
- control hints

## 최근 반영된 UX 수정

- Voice Index hover 시 캐릭터 프리뷰 변경
- Voice Index hover 확대 속도 개선
- Voice Index 오른쪽 숫자를 실제 포함 곡 수로 변경
- Voice Index가 화면 왼쪽에서 잘리지 않도록 위치 조정
- Voice Index 아래쪽 빈 공간을 줄이고 인덱스들이 영역을 채우도록 조정
- Song Select 진입 시 곡 인덱스가 stagger로 촤라락 정렬되는 애니메이션
- Song Select 인덱스 영역 마우스 휠 선택 이동
- Song Select fade 신호를 overlay box가 아닌 mask 방식으로 변경
- Song Select 곡 설명 카드 내부 여백 증가
- 1,000만 views 이상 곡에 `VOCALOID 神話入り` 왕관 배지 추가

## 알려진 이슈와 다음 작업

### 1. Lyrics Card

사용자가 요청한 다음 기능:

> Song Select 페이지에서 song index를 클릭하면 가사가 적힌 카드가 뜨도록 할 수 있나?

현재 상태:

- 아직 구현하지 않음
- 현재 Excel 데이터에는 가사 본문이 없음
- 곡 클릭은 현재 선택/더블클릭 placeholder에 가까움

권장 구현 방향:

1. `songsByVocaloid.js` 각 곡에 `lyrics` 또는 `lyricsUrl` 필드 추가
2. `SongLyricsCard.jsx` 신규 컴포넌트 생성
3. Song row click:
   - 첫 클릭은 선택
   - 이미 선택된 row를 다시 클릭하면 lyrics card open
4. Esc 또는 close button으로 lyrics card 닫기
5. 가사가 없으면 `Lyrics will be added later` 또는 출처 링크 카드 표시

주의:

- 가사 전문은 저작권 문제가 있을 수 있으므로 사용자가 직접 보유/작성/허가한 텍스트나 짧은 메모 중심으로 넣는 것이 안전함
- 외부 사이트에서 가사를 자동 수집하는 방식은 권장하지 않음

### 2. Preference Scores

현재 Excel에는 선호도 값이 없음.

다음 중 하나를 추가하면 됨:

- `preference`
- `preferenceScore`
- `score`
- `rating`

SongSelectPage의 normalize 로직이 자동으로 숫자 변환함.

### 3. Vercel Deploy

이전에 발생한 오류:

```txt
Failed to resolve /src/main.jsx from /vercel/path0/index.html
```

로컬 상태:

- `src/main.jsx` 존재
- `index.html` entry 정상
- production build 통과

Vercel에서 계속 실패하면 확인할 것:

- GitHub 저장소에 `src/main.jsx`가 실제로 올라갔는지
- Vercel Root Directory가 프로젝트 루트인지
- 대소문자 변경이 Git에 반영됐는지

## 주요 파일 목록

```txt
index.html
vite.config.js
package.json
src/main.jsx
src/App.jsx
src/index.css
src/components/CharacterSelectPage.jsx
src/components/MenuButton.jsx
src/components/CharacterStage.jsx
src/components/GeometricBackground.jsx
src/components/SongSelectPage.jsx
src/components/SongRow.jsx
src/components/SongCoverStage.jsx
src/components/SortTabs.jsx
src/data/characters.js
src/data/songsByVocaloid.js
src/data/songs.js
src/utils/vocadb.js
scripts/generate_songs_by_vocaloid.py
public/characters/.gitkeep
```

## 새 프로젝트에서 이어갈 때 체크리스트

1. 이 프로젝트 전체를 새 repository/project root로 복사
2. `npm install`
3. `npm run dev`
4. `src/main.jsx`와 `index.html` entry 확인
5. `/public/characters/*.png` 실제 캐릭터 이미지 추가
6. `songsByVocaloid.js` 데이터 유지 또는 Excel 변환 스크립트 재실행
7. `preference` 점수 컬럼 추가 여부 결정
8. Lyrics card 기능 구현 여부 결정
9. Vercel root directory를 프로젝트 루트로 설정

