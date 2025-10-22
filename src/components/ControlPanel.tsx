import React from 'react'
import '../styles/control-panel.css'

interface ControlPanelProps {
  slideTitle: string
  totalSlides: number
  currentIndex: number
  onToggleOverview: () => void
  onToggleEditor: () => void
  onExport: () => void
  isOverview: boolean
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  slideTitle,
  totalSlides,
  currentIndex,
  onToggleOverview,
  onToggleEditor,
  onExport,
  isOverview,
}) => {
  return (
    <header className="control-panel">
      <div className="control-panel__cluster">
        <div className="indicator-dot" />
        <span className="control-panel__meta">
          <strong>{currentIndex + 1}</strong>
          <span className="divider">/</span>
          <span>{totalSlides}</span>
        </span>
        <span className="control-panel__title">{slideTitle}</span>
      </div>
      <div className="control-panel__actions">
        <button type="button" className="control-btn" onClick={onToggleOverview}>
          {isOverview ? '返回演示' : '总览模式'}
        </button>
        <button type="button" className="control-btn" onClick={onToggleEditor}>
          编辑 Markdown
        </button>
        <button type="button" className="control-btn emphasis" onClick={onExport}>
          导出 PDF
        </button>
      </div>
    </header>
  )
}

export default ControlPanel
