import React from 'react'
import '../styles/progress.css'

interface ProgressIndicatorProps {
  currentIndex: number
  total: number
  onNavigate: (index: number) => void
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentIndex,
  total,
  onNavigate,
}) => {
  return (
    <div className="progress-indicator">
      {Array.from({ length: total }).map((_, idx) => (
        <button
          key={`dot-${idx}`}
          type="button"
          className={`progress-dot ${idx === currentIndex ? 'active' : ''}`}
          onClick={() => onNavigate(idx)}
          aria-label={`跳转到第 ${idx + 1} 页`}
        />
      ))}
      <div className="progress-counter">
        {currentIndex + 1} / {total}
      </div>
    </div>
  )
}

export default ProgressIndicator
