import React from 'react'
import '../styles/markdown-editor.css'

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  onClose: () => void
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ value, onChange, onClose }) => {
  return (
    <div className="markdown-editor-overlay" role="dialog" aria-modal="true">
      <div className="markdown-editor">
        <div className="editor-header">
          <div className="editor-title">Markdown 编辑器</div>
          <button type="button" className="editor-close" onClick={onClose}>
            关闭
          </button>
        </div>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="editor-textarea"
          spellCheck={false}
        />
        <div className="editor-footer">
          支持标准 Markdown 语法，使用 [CHART:名称] 创建图表占位符。
        </div>
      </div>
    </div>
  )
}

export default MarkdownEditor
