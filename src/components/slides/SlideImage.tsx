import React from 'react';
import { SlideMedia } from '../../types';

interface Props {
  media: SlideMedia;
}

export const SlideImage: React.FC<Props> = ({ media }) => {
  return (
    <figure className="space-y-1">
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        className="rounded-lg border border-slate-200 object-contain max-h-48 w-full bg-white"
      />
      {media.caption && (
        <figcaption className="text-xs text-slate-500 text-center">{media.caption}</figcaption>
      )}
    </figure>
  );
};
