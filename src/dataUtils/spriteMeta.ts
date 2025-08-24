import emojiPretty from 'emoji-datasource/emoji.json';
import type { GetSpriteMeta, SpriteMeta } from '../components/emoji/BaseEmojiProps';
import { EmojiStyle } from '../types/exposedTypes';

// We lazily build a map from unified (lower-case) to sheet coordinates from emoji-datasource
// and compute sheet dimensions once across all styles.

type EmojiDatasourceEntry = {
  unified: string;
  sheet_x: number;
  sheet_y: number;
  skin_variations?: Record<string, EmojiDatasourceEntry> | EmojiDatasourceEntry[];
};

const TILE_SIZE = 64; // px for each emoji tile in the selected sheet
const CELL_SIZE = TILE_SIZE + 2; // tile + 1px border on each side

const coordMap: Map<string, { x: number; y: number }> = new Map();
let maxX = 0;
let maxY = 0;
let built = false;

function sheetCdn(style: EmojiStyle): string {
  switch (style) {
    case EmojiStyle.TWITTER:
      return 'https://cdn.jsdelivr.net/npm/emoji-datasource-twitter/img/twitter/sheets/64.png';
    case EmojiStyle.GOOGLE:
      return 'https://cdn.jsdelivr.net/npm/emoji-datasource-google/img/google/sheets/64.png';
    case EmojiStyle.FACEBOOK:
      return 'https://cdn.jsdelivr.net/npm/emoji-datasource-facebook/img/facebook/sheets/64.png';
    case EmojiStyle.APPLE:
    default:
      return 'https://cdn.jsdelivr.net/npm/emoji-datasource-apple/img/apple/sheets/64.png';
  }
}

function recordEntry(e: EmojiDatasourceEntry) {
  const uni = e.unified.toLowerCase();
  coordMap.set(uni, { x: e.sheet_x, y: e.sheet_y });
  maxX = Math.max(maxX, e.sheet_x);
  maxY = Math.max(maxY, e.sheet_y);
}

// eslint-disable-next-line complexity
function handleVariations(item: EmojiDatasourceEntry) {
  const varsObj = item.skin_variations as Record<string, EmojiDatasourceEntry> | undefined;
  if (varsObj && !Array.isArray(varsObj)) {
    for (const key of Object.keys(varsObj)) {
      const v = varsObj[key];
      if (v && v.unified) recordEntry(v);
    }
  }
  const varsArr = item.skin_variations as EmojiDatasourceEntry[] | undefined;
  if (varsArr && Array.isArray(varsArr)) {
    for (const v of varsArr) {
      if (v && v.unified) recordEntry(v);
    }
  }
}

function buildIndex() {
  if (built) return;

  const data = (emojiPretty as unknown) as EmojiDatasourceEntry[];
  for (const item of data) {
    recordEntry(item);
    handleVariations(item);
  }

  built = true;
}

export const getSpriteMetaFromDatasource: GetSpriteMeta = (
  unified: string,
  style: EmojiStyle
): SpriteMeta | undefined => {
  if (style === EmojiStyle.NATIVE) return undefined;
  buildIndex();

  const uni = unified.toLowerCase();
  const coord = coordMap.get(uni);
  if (!coord) return undefined;

  const sheetUrl = sheetCdn(style);
  const x = coord.x * CELL_SIZE + 1;
  const y = coord.y * CELL_SIZE + 1;
  const sheetWidth = (maxX + 1) * CELL_SIZE + 1;
  const sheetHeight = (maxY + 1) * CELL_SIZE + 1;

  return {
    sheetUrl,
    sheetWidth,
    sheetHeight,
    tileSize: TILE_SIZE,
    x,
    y
  };
};
