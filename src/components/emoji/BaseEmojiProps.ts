import { CustomEmoji } from '../../config/customEmojiConfig';
import { DataEmoji } from '../../dataUtils/DataTypes';
import { EmojiStyle } from '../../types/exposedTypes';

export type SpriteMeta = {
  sheetUrl: string;
  sheetWidth: number; // total sheet width in px
  sheetHeight: number; // total sheet height in px
  tileSize: number; // single emoji tile size in px
  x: number; // left offset in px of the tile
  y: number; // top offset in px of the tile
};

export type GetSpriteMeta = (unified: string, style: EmojiStyle) => SpriteMeta | null | undefined;

export type BaseEmojiProps = {
  emoji?: DataEmoji | CustomEmoji;
  emojiStyle: EmojiStyle;
  unified: string;
  size?: number;
  lazyLoad?: boolean;
  getEmojiUrl?: GetEmojiUrl;
  className?: string;
  // sprite sheet support (optional)
  useSpriteSheets?: boolean;
  getSpriteMeta?: GetSpriteMeta;
};
export type GetEmojiUrl = (unified: string, style: EmojiStyle) => string;
