import React from 'react'
import type { Slide } from '../utils/markdownParser'
import { renderMarkdown } from '../utils/markdownParser'
import '../styles/overview.css'

interface OverviewGridProps {
  slides: Slide[]
  activeIndex: number
  onSelect: (index: number) => void
}

const OverviewGrid: React.FC<OverviewGridProps> = ({ slides, activeIndex, onSelect }) => {
  if (!slides.length) return null

  return (
    <div className="overview-grid" role="dialog" aria-modal="false">
      {slides.map((slide, index) => (
        <button
          key={slide.id}
          type="button"
          className={`overview-thumb ${index === activeIndex ? 'active' : ''}`}
          onClick={() => onSelect(index)}
        >
          <div className="overview-thumb-inner">
            <h3 className="overview-thumb-title">{slide.title || `第 ${index + 1} 页`}</h3>
            <div 
              className="overview-thumb-content"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(slide.content) }}
            />
          </div>
          <span className="overview-index">{index + 1}</span>
        </button>
      ))}
    </div>
  )
}

export default OverviewGrid
