import { cx } from 'flairup';
import * as React from 'react';

import { stylesheet } from '../../Stylesheet/stylesheet';

import { SpriteMeta } from './BaseEmojiProps';
import { emojiStyles } from './emojiStyles';

export function EmojiSprite({
  meta,
  size,
  ariaLabel,
  className
}: {
  meta: SpriteMeta;
  size?: number;
  ariaLabel: string;
  className?: string;
}) {
  const dimension = size ?? meta.tileSize;
  const style: React.CSSProperties = {
    width: dimension,
    height: dimension,
    backgroundImage: `url(${meta.sheetUrl})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: `${-meta.x}px ${-meta.y}px`,
    backgroundSize: `${meta.sheetWidth}px ${meta.sheetHeight}px`,
  };

  return (
    <span
      role="img"
      aria-label={ariaLabel}
      className={cx(styles.sprite, emojiStyles.common, className)}
      style={style}
    />
  );
}

const styles = stylesheet.create({
  sprite: {
    '.': 'epr-emoji-sprite',
    display: 'inline-block',
    maxWidth: 'var(--epr-emoji-fullsize)',
    maxHeight: 'var(--epr-emoji-fullsize)',
    minWidth: 'var(--epr-emoji-fullsize)',
    minHeight: 'var(--epr-emoji-fullsize)',
    padding: 'var(--epr-emoji-padding)'
  }
});
