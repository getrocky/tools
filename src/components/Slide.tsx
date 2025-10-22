import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { renderMarkdown } from '../utils/markdownParser'
import type { Slide as SlideType } from '../utils/markdownParser'
import '../styles/slide.css'

interface SlideProps {
  slide: SlideType
  isActive: boolean
  direction: number
}

const Slide: React.FC<SlideProps> = ({ slide, isActive, direction }) => {
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isActive && contentRef.current) {
      const listItems = contentRef.current.querySelectorAll('li')
      listItems.forEach((item, index) => {
        item.style.setProperty('--item-index', index.toString())
      })
    }
  }, [isActive, slide.id])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  }

  const getSlideClassName = () => {
    let className = 'slide'
    if (slide.level === 1) className += ' slide-level-1'
    if (slide.level === 2) className += ' slide-level-2'
    if (slide.level === 3) className += ' slide-level-3'
    if (slide.hasChart) className += ' slide-has-chart'
    return className
  }

  return (
    <motion.div
      key={slide.id}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      }}
      className={getSlideClassName()}
    >
      <div className="slide-container">
        {slide.title && (
          <motion.h1
            className={`slide-title slide-title-level-${slide.level}`}
            initial={{ opacity: 0, y: 50 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            {slide.title}
          </motion.h1>
        )}
        
        {slide.content && (
          <motion.div
            ref={contentRef}
            className="slide-content"
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            dangerouslySetInnerHTML={{ __html: renderMarkdown(slide.content) }}
          />
        )}
      </div>
    </motion.div>
  )
}

export default Slide
