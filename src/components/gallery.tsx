'use client'

import { useState } from 'react'

import { placeholderForShot } from '@/lib/placeholders'
import type { Shot } from '@/lib/types'

export function Gallery({ shots }: { shots: Shot[] }) {
  const [index, setIndex] = useState(0)
  const shot = shots[index] || { label: 'Photo', caption: '' }
  const src = shot.src || placeholderForShot(shot.label)
  const isVideo = /video/i.test(shot.label)

  return (
    <div className="gallery" id="photos">
      <div className="gallery-stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={shot.caption || shot.label} />
        {isVideo ? <span className="play-badge">Demo</span> : null}
      </div>
      {shots.length > 1 ? (
        <div className="thumbs" role="tablist" aria-label="Product photos">
          {shots.map((item, itemIndex) => (
            <button
              key={`${item.label}-${itemIndex}`}
              type="button"
              className={itemIndex === index ? 'is-on' : ''}
              onClick={() => setIndex(itemIndex)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src || placeholderForShot(item.label)} alt="" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
