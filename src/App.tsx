import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Slide from './components/Slide'
import ProgressIndicator from './components/ProgressIndicator'
import OverviewGrid from './components/OverviewGrid'
import ControlPanel from './components/ControlPanel'
import MarkdownEditor from './components/MarkdownEditor'
import { parseMarkdownToSlides } from './utils/markdownParser'
import { quarterlyReviewMarkdown } from './data/sampleContent'
import './styles/app.css'

const App: React.FC = () => {
  const [markdown, setMarkdown] = useState<string>(quarterlyReviewMarkdown)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<-1 | 0 | 1>(0)
  const [isOverview, setIsOverview] = useState(false)
  const [isEditorOpen, setIsEditorOpen] = useState(false)

  const presentation = useMemo(() => parseMarkdownToSlides(markdown), [markdown])
  const { slides, title } = presentation
  const currentSlide = slides[currentIndex]

  useEffect(() => {
    if (currentIndex >= slides.length) {
      setCurrentIndex(slides.length ? slides.length - 1 : 0)
    }
  }, [currentIndex, slides.length])

  useEffect(() => {
    setCurrentIndex(0)
    setDirection(0)
    setIsOverview(false)
  }, [markdown])

  const updateHash = useCallback((index: number) => {
    if (typeof window === 'undefined') return
    const targetSlide = slides[index]
    if (targetSlide) {
      window.location.hash = `#${encodeURIComponent(targetSlide.anchor)}`
    }
  }, [slides])

  const navigate = useCallback(
    (newIndex: number) => {
      if (newIndex < 0 || newIndex >= slides.length) return
      setDirection(newIndex > currentIndex ? 1 : -1)
      setCurrentIndex(newIndex)
      updateHash(newIndex)
    },
    [currentIndex, slides.length, updateHash],
  )

  const handlePrevSlide = useCallback(() => {
    if (currentIndex > 0) {
      navigate(currentIndex - 1)
    }
  }, [currentIndex, navigate])

  const handleNextSlide = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      navigate(currentIndex + 1)
    }
  }, [currentIndex, slides.length, navigate])

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (isEditorOpen) return

      switch (event.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          event.preventDefault()
          handlePrevSlide()
          break
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          event.preventDefault()
          handleNextSlide()
          break
        case 'Escape':
          event.preventDefault()
          if (isOverview) {
            setIsOverview(false)
          } else if (document.fullscreenElement) {
            void document.exitFullscreen()
          }
          break
        case 'o':
        case 'O':
          event.preventDefault()
          setIsOverview((prev) => !prev)
          break
        case 'f':
        case 'F':
          event.preventDefault()
          if (!document.fullscreenElement) {
            void document.documentElement.requestFullscreen()
          } else {
            void document.exitFullscreen()
          }
          break
        case 'Home':
          event.preventDefault()
          navigate(0)
          break
        case 'End':
          event.preventDefault()
          navigate(slides.length - 1)
          break
        default:
          break
      }
    },
    [handlePrevSlide, handleNextSlide, isOverview, navigate, slides.length, isEditorOpen],
  )

  const handleTouchStart = useCallback(
    (event: TouchEvent) => {
      if (isEditorOpen) return
      const touch = event.touches[0]
      const startX = touch.clientX
      const startY = touch.clientY

      const handleTouchMove = (moveEvent: TouchEvent) => {
        const moveTouch = moveEvent.touches[0]
        const deltaX = moveTouch.clientX - startX
        const deltaY = moveTouch.clientY - startY

        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
          if (deltaX > 0) {
            handlePrevSlide()
          } else {
            handleNextSlide()
          }
          document.removeEventListener('touchmove', handleTouchMove)
          document.removeEventListener('touchend', handleTouchEnd)
        }
      }

      const handleTouchEnd = () => {
        document.removeEventListener('touchmove', handleTouchMove)
        document.removeEventListener('touchend', handleTouchEnd)
      }

      document.addEventListener('touchmove', handleTouchMove)
      document.addEventListener('touchend', handleTouchEnd)
    },
    [handleNextSlide, handlePrevSlide, isEditorOpen],
  )

  useEffect(() => {
    const handleHashChange = () => {
      if (!slides.length) return
      const hashValue = decodeURIComponent(window.location.hash.replace(/^#/, ''))
      if (!hashValue) return

      const matchedIndex = slides.findIndex((slide) => slide.anchor === hashValue)
      if (matchedIndex >= 0) {
        setCurrentIndex(matchedIndex)
        return
      }

      const legacyMatch = hashValue.match(/slide-(\d+)/)
      if (legacyMatch) {
        const slideNumber = Number.parseInt(legacyMatch[1], 10)
        if (slideNumber > 0 && slideNumber <= slides.length) {
          setCurrentIndex(slideNumber - 1)
        }
      }
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [slides])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('touchstart', handleTouchStart, { passive: true })

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('touchstart', handleTouchStart)
    }
  }, [handleKeyDown, handleTouchStart])

  const handleToggleOverview = () => {
    setIsOverview((prev) => !prev)
  }

  const handleToggleEditor = () => {
    setIsEditorOpen((prev) => !prev)
  }

  const handleExportPDF = () => {
    window.print()
  }

  const handleSelectSlide = (index: number) => {
    navigate(index)
    setIsOverview(false)
  }

  if (slides.length === 0) {
    return (
      <div className="error-screen">
        <h1>无法解析 Markdown</h1>
        <p>请确保内容包含至少一个标题。</p>
      </div>
    )
  }

  return (
    <div className="app" role="application" aria-label={title}>
      <ControlPanel
        slideTitle={currentSlide?.title || '未命名页面'}
        totalSlides={slides.length}
        currentIndex={currentIndex}
        onToggleOverview={handleToggleOverview}
        onToggleEditor={handleToggleEditor}
        onExport={handleExportPDF}
        isOverview={isOverview}
      />

      {!isOverview && currentSlide && (
        <>
          <div className="slides-container">
            <AnimatePresence mode="wait" custom={direction}>
              <Slide key={currentSlide.id} slide={currentSlide} isActive direction={direction} />
            </AnimatePresence>
          </div>

          <ProgressIndicator currentIndex={currentIndex} total={slides.length} onNavigate={navigate} />
        </>
      )}

      {isOverview && (
        <OverviewGrid slides={slides} activeIndex={currentIndex} onSelect={handleSelectSlide} />
      )}

      {isEditorOpen && (
        <MarkdownEditor value={markdown} onChange={setMarkdown} onClose={handleToggleEditor} />
      )}
    </div>
  )
}

export default App
