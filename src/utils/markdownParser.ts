import { marked } from 'marked'

marked.setOptions({
  gfm: true,
  breaks: true,
})

const KEYWORDS = ['TAB', 'ROI', 'GMV', 'NPS', 'SKU', '利润', '消耗', '增长', '复盘', '优化师', 'MKT']
const CHART_REGEX = /\[CHART:([^\]]+)\]/

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const createAnchor = (title: string, index: number) => {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')

  return base ? `${base}-${index}` : `slide-${index}`
}

interface BuildingSlide {
  title: string
  level: number
  contentLines: string[]
  rawLines: string[]
}

export interface Slide {
  id: string
  anchor: string
  index: number
  title: string
  content: string
  rawMarkdown: string
  level: number
  hasChart: boolean
  chartName?: string
}

export interface ParsedPresentation {
  slides: Slide[]
  title: string
}

const preprocessMarkdown = (markdown: string) => markdown.replace(/\r\n?/g, '\n').trim()

const normalizeBlankLines = (text: string) => text.replace(/\n{3,}/g, '\n\n')

const highlightNumbers = (input: string) => {
  let output = input

  output = output.replace(/([-+]?\d[\d,]*(?:\.\d+)?%)/g, '<span class="highlight-percent">$1</span>')
  output = output.replace(/¥\s?(\d[\d,]*(?:\.\d+)?)/g, '<span class="highlight-money">¥$1</span>')
  output = output.replace(/(\d[\d,]*(?:\.\d+)?)(\s*)(亿|万|千|百)/g, '<span class="highlight-number">$1</span>$2<span class="highlight-number">$3</span>')
  output = output.replace(/(\d[\d,]{2,})/g, '<span class="highlight-number">$1</span>')

  return output
}

const highlightKeywords = (input: string) => {
  return KEYWORDS.reduce((acc, keyword) => {
    const pattern = /[A-Za-z0-9]/.test(keyword)
      ? new RegExp(`\\b${escapeRegExp(keyword)}\\b`, 'gi')
      : new RegExp(escapeRegExp(keyword), 'g')
    return acc.replace(pattern, (match) => `<span class="highlight-keyword">${match}</span>`)
  }, input)
}

const injectChartPlaceholder = (input: string) =>
  input.replace(CHART_REGEX, (_match, chartName: string) => `
<div class="chart-placeholder">
  <div class="chart-icon">📊</div>
  <div class="chart-name">${chartName}</div>
</div>
`)

export const enhanceContentForDisplay = (content: string): string => {
  const withCharts = injectChartPlaceholder(content)
  const withNumbers = highlightNumbers(withCharts)
  return highlightKeywords(withNumbers)
}

export const renderMarkdown = (markdown: string): string => {
  const enhanced = enhanceContentForDisplay(markdown)
  return marked.parse(enhanced) as string
}

export const parseMarkdownToSlides = (markdown: string): ParsedPresentation => {
  const normalized = preprocessMarkdown(markdown)
  const lines = normalized.split('\n')
  const slides: Slide[] = []
  let presentationTitle = 'Presentation'
  let current: BuildingSlide | null = null

  const finalizeSlide = () => {
    if (!current) return

    const content = normalizeBlankLines(current.contentLines.join('\n')).trim()
    const rawMarkdown = normalizeBlankLines(current.rawLines.join('\n')).trim()

    if (!current.title && !content) {
      current = null
      return
    }

    const index = slides.length
    const anchor = createAnchor(current.title || `slide-${index + 1}`, index + 1)
    const chartMatch = content.match(CHART_REGEX)

    slides.push({
      id: anchor,
      anchor,
      index,
      title: current.title,
      content,
      rawMarkdown,
      level: current.level,
      hasChart: Boolean(chartMatch),
      chartName: chartMatch ? chartMatch[1] : undefined,
    })

    current = null
  }

  lines.forEach((line, idx) => {
    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/)

    if (headingMatch) {
      const depth = headingMatch[1].length
      const headingText = headingMatch[2].trim()

      if (depth <= 3) {
        finalizeSlide()

        if (depth === 1 && slides.length === 0 && !presentationTitle) {
          presentationTitle = headingText
        } else if (depth === 1 && slides.length === 0) {
          presentationTitle = headingText
        }

        current = {
          title: headingText,
          level: depth,
          contentLines: [],
          rawLines: [line],
        }
        return
      }
    }

    if (!current) {
      current = {
        title: '',
        level: 1,
        contentLines: [],
        rawLines: [],
      }
    }

    current.contentLines.push(line)
    current.rawLines.push(line)
  })

  finalizeSlide()

  if (slides.length === 0 && normalized.length) {
    const anchor = createAnchor('slide-1', 1)
    const chartMatch = normalized.match(CHART_REGEX)
    slides.push({
      id: anchor,
      anchor,
      index: 0,
      title: presentationTitle,
      content: normalized,
      rawMarkdown: normalized,
      level: 1,
      hasChart: Boolean(chartMatch),
      chartName: chartMatch ? chartMatch[1] : undefined,
    })
  }

  if (slides.length > 0 && normalized.startsWith('# ')) {
    const firstHeading = normalized.match(/^#\s+(.+)$/m)
    if (firstHeading) {
      presentationTitle = firstHeading[1]
    }
  }

  return {
    slides,
    title: presentationTitle,
  }
}
