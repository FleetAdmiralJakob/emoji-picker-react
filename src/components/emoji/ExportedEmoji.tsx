import * as React from 'react';

import { EmojiStyle } from '../../types/exposedTypes';
import { getSpriteMetaFromDatasource } from '../../dataUtils/spriteMeta';

import { GetEmojiUrl } from './BaseEmojiProps';
import { ViewOnlyEmoji } from './ViewOnlyEmoji';

export function ExportedEmoji({
  unified,
  size = 32,
  emojiStyle = EmojiStyle.APPLE,
  lazyLoad = false,
  getEmojiUrl,
  emojiUrl
}: {
  unified: string;
  emojiStyle?: EmojiStyle;
  size?: number;
  lazyLoad?: boolean;
  getEmojiUrl?: GetEmojiUrl;
  emojiUrl?: string;
}) {
  if (!unified && !emojiUrl && !getEmojiUrl) {
    return null;
  }

  const useSpriteSheets = emojiStyle !== EmojiStyle.NATIVE;

  return (
    <ViewOnlyEmoji
      unified={unified}
      size={size}
      emojiStyle={emojiStyle}
      lazyLoad={lazyLoad}
      getEmojiUrl={emojiUrl ? () => emojiUrl : getEmojiUrl}
      // Prefer sprites when possible
      useSpriteSheets={useSpriteSheets}
      getSpriteMeta={getSpriteMetaFromDatasource}
    />
  );
}
