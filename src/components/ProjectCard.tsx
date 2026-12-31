import React, { useId } from 'react'
import { Link } from 'react-router-dom'
import type { Project, ProjectGalleryItem } from '@/types/portfolio'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { GitHubIcon } from '@/components/ui/Icons'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  index: number
}

function getRepoPath(url?: string): string | null {
  if (!url) return null
  try {
    const parsed = new URL(url)
    return parsed.pathname.replace(/^\/+/, '').replace(/\/+$/, '') || null
  } catch {
    return null
  }
}

interface CoverFrameProps {
  item: ProjectGalleryItem
  className?: string
}

const ScreenshotFrame: React.FC<CoverFrameProps> = ({
  item,
  className,
}) => (
  <div
    className={cn(
      'overflow-hidden rounded-[6px] sm:rounded-lg md:rounded-xl border aspect-[16/9] flex items-center justify-center transition-transform duration-500 ease-out motion-reduce:transition-none bg-[#0b0d14] border-white/15 ring-1 ring-white/5 shadow-[0_14px_34px_rgba(0,0,0,0.68)] md:shadow-[0_24px_60px_rgba(0,0,0,0.75)]',
      className
    )}
  >
    <div className="w-full h-full overflow-hidden flex items-center justify-center">
      <img
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading="lazy"
        decoding="async"
        className="w-full h-full block object-contain"
      />
    </div>
  </div>
)

interface ThreePanelStageProps {
  center: ProjectGalleryItem
  left: ProjectGalleryItem
  right: ProjectGalleryItem
}

const ThreePanelStage: React.FC<ThreePanelStageProps> = ({
  center,
  left,
  right,
}) => (
  <div className="relative w-full overflow-hidden border-b border-border-subtle bg-[#0b0d12] px-3 py-5 sm:px-6 sm:py-7 md:px-8 md:py-8 lg:px-10 lg:py-10">
    {/* Subtle atmospheric radial glow and gradient */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_10%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(ellipse_at_85%_85%,rgba(59,130,246,0.08),transparent_55%),linear-gradient(180deg,#0e1018_0%,#090a0f_100%)]"
    />

    {/* Unified proportional 3-panel layered composition across desktop, tablet, and mobile */}
    <div className="relative z-10 flex items-center justify-center mx-auto w-full max-w-4xl py-[clamp(0.4rem,1.6vw,1rem)]">
      {/* Left offset panel */}
      <div className="absolute left-0 top-1/2 -translate-y-[42%] w-[42%] z-10 -rotate-[3deg] opacity-90 group-hover:-rotate-[1.75deg] group-hover:scale-[1.02] transition-transform duration-500 ease-out motion-reduce:transition-none">
        <ScreenshotFrame item={left} />
      </div>

      {/* Right offset panel */}
      <div className="absolute right-0 top-1/2 -translate-y-[38%] w-[42%] z-10 rotate-[3deg] opacity-90 group-hover:rotate-[1.75deg] group-hover:scale-[1.02] transition-transform duration-500 ease-out motion-reduce:transition-none">
        <ScreenshotFrame item={right} />
      </div>

      {/* Dominant center panel */}
      <div className="relative w-[66%] z-20 group-hover:scale-[1.015] transition-transform duration-500 ease-out motion-reduce:transition-none">
        <ScreenshotFrame
          item={center}
          className="border-white/20 shadow-[0_18px_42px_rgba(0,0,0,0.78)] md:shadow-[0_30px_75px_rgba(0,0,0,0.85)]"
        />
      </div>
    </div>
  </div>
)

const TradingTerminalWindow: React.FC<{
  title: string
  meta?: string
  accentDot?: 'cyan' | 'emerald'
  className?: string
  children: React.ReactNode
}> = ({ title, meta, accentDot = 'emerald', className, children }) => (
  <div
    className={cn(
      '@container overflow-hidden rounded-[6px] sm:rounded-lg md:rounded-xl border aspect-[16/9] flex flex-col bg-[#080d14] border-cyan-400/15 ring-1 ring-white/[0.04] shadow-[0_14px_34px_rgba(0,0,0,0.72)] md:shadow-[0_24px_60px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out motion-reduce:transition-none',
      className
    )}
  >
    {/* Terminal window header */}
    <div className="flex items-center justify-between gap-[2cqw] px-[3.2cqw] py-[1.8cqw] bg-[#0c1420]/95 border-b border-white/[0.07] shrink-0">
      <div className="flex items-center gap-[1.6cqw] min-w-0">
        <span
          aria-hidden="true"
          className={cn(
            'h-[1.4cqw] w-[1.4cqw] rounded-full shrink-0',
            accentDot === 'emerald'
              ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.65)]'
              : 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.65)]'
          )}
        />
        <span className="font-mono font-medium uppercase tracking-[0.12em] text-slate-200 text-[clamp(3.5px,2.3cqw,11px)] truncate">
          {title}
        </span>
      </div>
      {meta && (
        <span className="font-mono uppercase tracking-[0.1em] text-slate-400/80 text-[clamp(3px,1.75cqw,9px)] whitespace-nowrap shrink-0">
          {meta}
        </span>
      )}
    </div>

    {/* Window body */}
    <div className="relative flex-1 min-h-0 flex flex-col">{children}</div>
  </div>
)

const TradingTerminalCover: React.FC = () => {
  const gradientId = useId()
  const equityAreaGradId = `${gradientId}-equity-area`
  const equityStrokeGradId = `${gradientId}-equity-stroke`

  return (
  <div
    role="img"
    aria-label="Illustrative Trading Strategy Arena terminal interface showing an equity backtesting chart, strategy comparison for Momentum, Mean Reversion, and RSI, and risk analytics tiles for Sharpe Ratio, Maximum Drawdown, Alpha, and Beta"
    className="relative w-full overflow-hidden border-b border-border-subtle bg-[#070b11] px-3 py-5 sm:px-6 sm:py-7 md:px-8 md:py-8 lg:px-10 lg:py-10"
  >
    {/* Deep navy/charcoal atmosphere with restrained cyan/emerald radial glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_12%,rgba(6,182,212,0.16),transparent_60%),radial-gradient(ellipse_at_15%_88%,rgba(16,185,129,0.11),transparent_55%),radial-gradient(ellipse_at_88%_78%,rgba(6,182,212,0.08),transparent_52%),linear-gradient(180deg,#0b121c_0%,#06090e_100%)]"
    />
    {/* Subtle institutional terminal grid texture */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,rgba(148,163,184,0.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.6)_1px,transparent_1px)] bg-[size:36px_36px]"
    />

    {/* Unified proportional 3-panel layered composition matching NexusForge */}
    <div
      aria-hidden="true"
      className="relative z-10 flex items-center justify-center mx-auto w-full max-w-4xl py-[clamp(0.4rem,1.6vw,1rem)]"
    >
      {/* Left offset panel — Strategy Comparison (key content placed in visible outer left strip) */}
      <div className="absolute left-0 top-1/2 -translate-y-[42%] w-[42%] z-10 -rotate-[3deg] opacity-95 group-hover:-rotate-[1.75deg] group-hover:scale-[1.02] transition-transform duration-500 ease-out motion-reduce:transition-none">
        <TradingTerminalWindow
          title="Strategies"
          accentDot="cyan"
        >
          <div className="flex-1 flex flex-col justify-between p-[2.8cqw] bg-[linear-gradient(180deg,#080f18_0%,#070b12_100%)]">
            <div className="flex-1 grid grid-rows-3 gap-[1.8cqw] w-[42%] min-w-0">
              {[
                {
                  name: 'Momentum',
                  stroke: '#10b981',
                  path: 'M2 16 L18 13 L34 15 L50 9 L66 11 L82 5 L98 7',
                  dotColor: 'bg-emerald-400',
                },
                {
                  name: 'Mean Reversion',
                  stroke: '#22d3ee',
                  path: 'M2 11 L18 14 L34 7 L50 12 L66 8 L82 13 L98 8',
                  dotColor: 'bg-cyan-400',
                },
                {
                  name: 'RSI',
                  stroke: '#94a3b8',
                  path: 'M2 12 L18 8 L34 13 L50 7 L66 11 L82 8 L98 10',
                  dotColor: 'bg-slate-400',
                },
              ].map((strategy) => (
                <div
                  key={strategy.name}
                  className="flex flex-col justify-between gap-[1cqw] px-[2cqw] py-[1.6cqw] rounded-[4px] bg-white/[0.03] border border-white/[0.07] min-w-0"
                >
                  <div className="flex items-center gap-[1.4cqw] min-w-0">
                    <span
                      className={cn(
                        'h-[1.2cqw] w-[1.2cqw] rounded-full shrink-0',
                        strategy.dotColor
                      )}
                    />
                    <span className="font-mono font-medium text-slate-200 text-[clamp(2.8px,2.15cqw,8.5px)] leading-none truncate">
                      {strategy.name}
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 100 18"
                    className="w-full h-[38%] block"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <line
                      x1="0"
                      y1="9"
                      x2="100"
                      y2="9"
                      stroke="rgba(148,163,184,0.18)"
                      strokeWidth="0.7"
                      strokeDasharray="2 2"
                    />
                    <path
                      d={strategy.path}
                      stroke={strategy.stroke}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </TradingTerminalWindow>
      </div>

      {/* Right offset panel — Risk Analytics (key tiles placed in visible outer right strip) */}
      <div className="absolute right-0 top-1/2 -translate-y-[38%] w-[42%] z-10 rotate-[3deg] opacity-95 group-hover:rotate-[1.75deg] group-hover:scale-[1.02] transition-transform duration-500 ease-out motion-reduce:transition-none">
        <TradingTerminalWindow
          title=""
          meta="Risk Analytics"
          accentDot="emerald"
        >
          <div className="flex-1 flex justify-end p-[2.8cqw] bg-[linear-gradient(180deg,#080f18_0%,#070b12_100%)]">
            <div className="w-[38%] grid grid-rows-4 gap-[1.5cqw] min-w-0">
              {[
                { label: 'Sharpe Ratio', accent: 'bg-emerald-400/75', width: 'w-[70%]' },
                { label: 'Max Drawdown', accent: 'bg-cyan-400/75', width: 'w-[48%]' },
                { label: 'Alpha', accent: 'bg-emerald-400/65', width: 'w-[58%]' },
                { label: 'Beta', accent: 'bg-cyan-400/65', width: 'w-[52%]' },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col justify-between px-[1.8cqw] py-[1.2cqw] rounded-[4px] bg-white/[0.03] border border-white/[0.07] min-w-0 text-right"
                >
                  <div className="flex items-center justify-end gap-[1.1cqw] min-w-0">
                    <span className="font-mono uppercase tracking-[0.04em] text-slate-300 text-[clamp(2.5px,1.95cqw,7.5px)] leading-none truncate">
                      {metric.label}
                    </span>
                    <span className="font-mono font-semibold text-slate-200 text-[clamp(3px,2.2cqw,8.5px)] leading-none shrink-0">
                      —
                    </span>
                  </div>
                  <div className="h-[0.7cqw] min-h-[1.5px] w-full rounded-full bg-white/[0.07] overflow-hidden flex justify-end">
                    <div className={cn('h-full rounded-full', metric.accent, metric.width)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TradingTerminalWindow>
      </div>

      {/* Dominant center panel — Equity & Backtesting */}
      <div className="relative w-[66%] z-20 group-hover:scale-[1.015] transition-transform duration-500 ease-out motion-reduce:transition-none">
        <TradingTerminalWindow
          title="Backtest Engine · Equity Curve"
          meta="Illustrative"
          accentDot="emerald"
          className="border-cyan-300/25 shadow-[0_18px_42px_rgba(0,0,0,0.82)] md:shadow-[0_30px_75px_rgba(0,0,0,0.88)]"
        >
          <div className="flex-1 flex flex-col justify-between p-[3.2cqw] gap-[1.8cqw] bg-[radial-gradient(ellipse_at_60%_20%,rgba(6,182,212,0.09),transparent_65%),linear-gradient(180deg,#09111b_0%,#060a10_100%)]">
            {/* Compact legend row (zero fabricated numbers or tickers) */}
            <div className="flex items-center justify-between gap-[2cqw] shrink-0">
              <div className="flex items-center gap-[2.8cqw]">
                <span className="inline-flex items-center gap-[1.1cqw] font-mono text-slate-300 text-[clamp(3px,1.8cqw,10px)]">
                  <span className="h-[1cqw] w-[2.6cqw] rounded-full bg-emerald-400" />
                  Portfolio Equity
                </span>
                <span className="inline-flex items-center gap-[1.1cqw] font-mono text-slate-400 text-[clamp(3px,1.8cqw,10px)]">
                  <span className="h-[1px] w-[2.6cqw] border-t border-dashed border-cyan-400/70" />
                  Baseline
                </span>
              </div>
              <span className="font-mono uppercase tracking-[0.08em] text-cyan-300/80 text-[clamp(2.8px,1.65cqw,9px)]">
                Y: Equity
              </span>
            </div>

            {/* Custom inline SVG equity curve with subtle grid */}
            <div className="relative flex-1 min-h-0">
              <svg
                viewBox="0 0 400 150"
                preserveAspectRatio="none"
                className="w-full h-full block"
              >
                <defs>
                  <linearGradient id={equityAreaGradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                    <stop offset="65%" stopColor="#06b6d4" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id={equityStrokeGradId} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="55%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                </defs>

                {/* Horizontal & vertical subtle gridlines */}
                {[25, 55, 85, 115].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="400"
                    y2={y}
                    stroke="rgba(148,163,184,0.12)"
                    strokeWidth="0.75"
                  />
                ))}
                {[66, 133, 200, 266, 333].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="145"
                    stroke="rgba(148,163,184,0.08)"
                    strokeWidth="0.75"
                  />
                ))}

                {/* Reference baseline */}
                <line
                  x1="0"
                  y1="85"
                  x2="400"
                  y2="85"
                  stroke="rgba(34,211,238,0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Area fill (illustrative curve derived visually from equity progression) */}
                <path
                  d="M0 85 L12 103 L24 109 L36 122 L48 117 L60 128 L72 119 L84 114 L96 125 L108 110 L120 102 L132 107 L144 96 L156 91 L168 83 L180 86 L192 72 L204 64 L216 68 L228 52 L240 42 L252 48 L264 36 L276 41 L288 30 L300 47 L312 58 L324 53 L336 69 L348 61 L360 72 L372 64 L384 56 L400 50 L400 145 L0 145 Z"
                  fill={`url(#${equityAreaGradId})`}
                />

                {/* Main equity curve */}
                <path
                  d="M0 85 L12 103 L24 109 L36 122 L48 117 L60 128 L72 119 L84 114 L96 125 L108 110 L120 102 L132 107 L144 96 L156 91 L168 83 L180 86 L192 72 L204 64 L216 68 L228 52 L240 42 L252 48 L264 36 L276 41 L288 30 L300 47 L312 58 L324 53 L336 69 L348 61 L360 72 L372 64 L384 56 L400 50"
                  fill="none"
                  stroke={`url(#${equityStrokeGradId})`}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* End point marker */}
                <circle cx="400" cy="50" r="3.5" fill="#34d399" />
              </svg>
            </div>

            {/* Date axis label & non-fabricated period ticks */}
            <div className="flex items-center justify-between pt-[1.2cqw] border-t border-white/[0.08] font-mono uppercase tracking-[0.1em] text-slate-500 text-[clamp(2.8px,1.55cqw,8.5px)] shrink-0">
              <span>t₀</span>
              <span>t₁</span>
              <span className="text-slate-400">Date (Illustrative)</span>
              <span>t₂</span>
              <span>t₃</span>
              <span>T</span>
            </div>
          </div>
        </TradingTerminalWindow>
      </div>
    </div>
  </div>
  )
}

const ProjectCoverCollage: React.FC<{ project: Project }> = ({ project }) => {
  // Custom institutional trading terminal cover for Trading Strategy Arena
  if (project.slug === 'trading-strategy-arena') {
    return <TradingTerminalCover />
  }

  const images = project.gallery ?? []
  if (images.length === 0) return null

  // Three+ verified screenshots (NexusForge):
  // center = main.webp, left = dashboard.webp, right = room.webp
  if (images.length >= 3) {
    const [center, left, right] = images
    return <ThreePanelStage center={center} left={left} right={right} />
  }

  // Two-screenshot fallback for other projects
  if (images.length === 2) {
    const [primary, secondary] = images
    return (
      <ThreePanelStage
        center={primary}
        left={secondary}
        right={secondary}
      />
    )
  }

  // Single screenshot fallback
  return (
    <div className="relative w-full overflow-hidden border-b border-border-subtle bg-[#0b0d12] px-5 py-6 sm:px-8 sm:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(59,130,246,0.14),transparent_62%),linear-gradient(180deg,#0f1219_0%,#090a0f_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-3xl">
        <ScreenshotFrame item={images[0]} />
      </div>
    </div>
  )
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const repoPath = getRepoPath(project.links.github)
  const displayIndex = String(index + 1).padStart(2, '0')

  return (
    <Card className="group border border-border-subtle bg-card overflow-hidden hover:border-border-subtle/90 transition-smooth">
      {/* Full-width multi-screenshot showcase cover */}
      <ProjectCoverCollage project={project} />

      {/* Project details below the cover */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Meta strip: index, category, repository path */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-widest text-accent">
              {displayIndex}
            </span>
            <Badge
              variant="accent"
              className="bg-accent/10 border-accent/20 text-accent font-mono uppercase tracking-wider text-[11px]"
            >
              {project.category}
            </Badge>
          </div>

          {repoPath && (
            <span className="font-mono text-xs text-text-secondary truncate max-w-full">
              {repoPath}
            </span>
          )}
        </div>

        {/* Main details + highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-6 lg:gap-10">
          <div className="space-y-4">
            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary font-sans">
                {project.title}
              </h3>

              <p className="text-sm text-text-secondary leading-relaxed font-sans max-w-2xl">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tech.map((t) => (
                <Badge key={t} variant="outline" className="text-[11px]">
                  {t}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center justify-center font-sans font-medium rounded-md transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent bg-text-primary text-background hover:bg-text-secondary active:scale-[0.98] text-xs px-4 py-2"
              >
                View Case Study
                <ArrowRight size={12} className="ml-1.5 stroke-[2]" aria-hidden="true" />
              </Link>

              {project.links.github && (
                <Button
                  variant="secondary"
                  size="sm"
                  href={project.links.github}
                  external
                  className="text-xs py-2"
                >
                  <GitHubIcon size={13} className="mr-1.5" aria-hidden="true" />
                  GitHub
                </Button>
              )}

              {project.links.demo && (
                <Button
                  variant="ghost"
                  size="sm"
                  href={project.links.demo}
                  external
                  className="text-xs text-text-secondary hover:text-text-primary py-2"
                >
                  <ExternalLink size={13} className="mr-1.5 stroke-[1.5]" aria-hidden="true" />
                  Live Demo
                </Button>
              )}
            </div>
          </div>

          {project.highlights.length > 0 && (
            <div className="border-t border-border-subtle/70 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 flex flex-col justify-center">
              <ul className="space-y-3 text-sm text-text-secondary font-sans leading-relaxed">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/80 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard
