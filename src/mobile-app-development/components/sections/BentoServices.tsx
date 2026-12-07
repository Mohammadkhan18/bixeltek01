'use client'
import { Check } from 'lucide-react'
import type { ServiceItem, ServicesData } from '../../data/types'
import { Button, Reveal, Section, SectionHeading, TextLink, cx } from '../ui/primitives'

/* ---------- Tile styling: one colour per tile, heading/body tuned to the fill ---------- */
const TILES = [
  { bg: 'bg-[rgb(var(--bx-primary)/.22)]', head: 'text-bx-deep', body: 'text-bx-deep/75' },
  { bg: 'bg-[#F6A6C1]', head: 'text-[#6E1442]', body: 'text-[#6E1442]/75' },
  { bg: 'bg-[#CFE3A8]', head: 'text-[#2C5A1B]', body: 'text-[#2C5A1B]/75' },
  { bg: 'bg-[#FFE28A]', head: 'text-[#5E4500]', body: 'text-[#5E4500]/75' },
  { bg: 'bg-[#F7B07C]', head: 'text-[#702A0B]', body: 'text-[#702A0B]/75' },
  { bg: 'bg-[#B8CBDD]', head: 'text-[#1C3A58]', body: 'text-[#1C3A58]/75' },
  { bg: 'bg-[#E3D9F7]', head: 'text-[#31157A]', body: 'text-[#31157A]/80' },
]

/* ---------- Visuals: small product mockups, cropped by the tile edge ---------- */
function Visual({ item }: { item: ServiceItem }) {
  switch (item.visual) {
    case 'roles':
      return (
        <div className="relative mx-auto mt-auto w-full max-w-[19rem]">
          <div className="-rotate-3 rounded-2xl bg-white p-4 shadow-xl shadow-black/10">
            <p className="text-xs font-semibold text-bx-ink">Who uses the app</p>
            {[
              ['Admin', 'Manage everything', 'rgb(var(--bx-primary))'],
              ['Staff', 'Handle orders', 'rgb(var(--bx-primary-deep))'],
              ['User', 'Browse and book', 'rgb(var(--bx-pink))'],
            ].map(([r, d, c]) => (
              <div key={r} className="mt-3 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: c }}>{r[0]}</span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-bx-ink">{r}</p>
                  <p className="text-xs text-bx-muted">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="relative -mb-10 mt-[-0.5rem] ml-8 rotate-2 rounded-2xl bg-white p-4 shadow-xl shadow-black/10 lg:-mb-12">
            <p className="text-xs font-semibold text-bx-ink">First release</p>
            {['Sign up and log in', 'Browse and search', 'Place an order'].map((s) => (
              <p key={s} className="mt-2 flex items-center gap-2 text-xs text-bx-ink"><Check size={13} className="text-emerald-500" />{s}</p>
            ))}
            <p className="mt-3 rounded-lg border border-dashed border-bx-line px-2 py-1.5 text-[11px] text-bx-muted">Later: loyalty points, referrals</p>
          </div>
        </div>
      )
    case 'wireframe':
      return (
        <div className="relative -mb-14 flex flex-1 items-end justify-center gap-3">
          {[-6, 0, 6].map((deg, k) => (
            <div key={k} className="w-24 shrink-0 rounded-[1.4rem] bg-white p-2 shadow-xl shadow-black/10 md:w-28" style={{ transform: `rotate(${deg}deg) translateY(${k === 1 ? -14 : 8}px)` }}>
              <div className="h-14 rounded-xl bg-[#FBD3E1]" />
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-black/10" />
              <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-black/10" />
              <div className="mt-3 grid grid-cols-2 gap-1.5">
                <div className="h-8 rounded-lg bg-black/5" /><div className="h-8 rounded-lg bg-black/5" />
              </div>
              <div className="mt-3 h-6 rounded-full bg-bx-ink" />
            </div>
          ))}
          <span className="absolute right-2 top-0 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#6E1442] shadow-lg lg:block">Approved before coding</span>
        </div>
      )
    case 'platforms':
      return (
        <div className="mt-auto rounded-2xl bg-bx-ink p-4 text-white shadow-xl shadow-black/15">
          <div className="flex items-center justify-between text-xs text-white/60"><span>App build</span><span>v1.0</span></div>
          <p className="mt-3 text-2xl font-bold tracking-tight">2 stores</p>
          <div className="mt-3 flex gap-2">
            {['iOS', 'Android'].map((p) => (
              <span key={p} className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold"><Check size={12} className="text-emerald-300" />{p}</span>
            ))}
          </div>
        </div>
      )
    case 'server':
      return (
        <div className="-mb-8 mt-auto rounded-t-2xl bg-white p-4 pb-10 shadow-xl shadow-black/10">
          {[
            ['API', 'Requests and sign-in', '#F6A6C1'],
            ['Database', 'Users, orders, content', '#CFE3A8'],
            ['Admin panel', 'Your team runs the app', '#B8CBDD'],
          ].map(([t, d, c], k) => (
            <div key={t} className={cx('flex items-center gap-3', k > 0 && 'mt-3')}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-bx-ink" style={{ background: c }}>{t[0]}</span>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="text-sm font-semibold text-bx-ink">{t}</p>
                <p className="truncate text-xs text-bx-muted">{d}</p>
              </div>
              <span className="text-[11px] font-medium text-emerald-600">Live</span>
            </div>
          ))}
        </div>
      )
    case 'chips': {
      const tilt = [-4, 3, -2, 5, -3, 2, -5]
      const dot = ['#F6A6C1', '#CFE3A8', '#FFE28A', '#B8CBDD', '#CDBDEF', '#F7B07C', '#9ED8D0']
      return (
        <div className="flex flex-1 flex-wrap content-center justify-center gap-3">
          {item.chips?.map((c, k) => (
            <span key={c} className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-bx-ink shadow-lg shadow-black/10" style={{ transform: `rotate(${tilt[k % 7]}deg)` }}>
              <span className="h-3 w-3 rounded-md" style={{ background: dot[k % 7] }} />{c}
            </span>
          ))}
        </div>
      )
    }
    case 'release':
      return (
        <div className="mx-auto -mb-8 mt-auto w-full max-w-[16rem] rounded-t-[2rem] border-[7px] border-b-0 border-bx-ink bg-white p-3 pb-10">
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-bx-ink/20" />
          <div className="rounded-xl bg-bx-soft p-2.5 text-xs text-bx-ink"><span className="font-semibold">Build approved.</span> Ready for the store.</div>
          {['Supported devices', 'Production build', 'Store listing', 'Release'].map((s) => (
            <p key={s} className="mt-2.5 flex items-center gap-2 text-xs font-medium text-bx-ink"><Check size={13} className="text-emerald-500" />{s}</p>
          ))}
        </div>
      )
    case 'support':
      return (
        <div className="flex flex-1 flex-wrap content-center justify-center gap-3">
          {['Bug fixes', 'OS updates', 'Performance tuning', 'New features'].map((s) => (
            <span key={s} className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-bx-ink shadow-lg shadow-black/10">
              <Check size={14} className="text-emerald-500" />{s}
            </span>
          ))}
        </div>
      )
  }
}

export default function BentoServices({ data }: { data: ServicesData }) {
  return (
    <Section id="services">
      <SectionHeading eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

      {/* Breaks out of the Section container so the grid is 90% of the viewport.
          Uniform cards: 1 column on mobile, 2 on tablet, 3 on desktop (2 rows of 3). */}
      <div className="relative left-1/2 mt-14 grid w-[min(90vw,1440px)] -translate-x-1/2 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.items.map((it, i) => {
          const t = TILES[i % TILES.length]
          return (
            <Reveal key={it.title} delay={(i % 3) * 0.05}>
              <article className={cx('relative flex h-[26rem] flex-col overflow-hidden rounded-[2rem] p-7 md:p-9', t.bg)}>
                <h3 className={cx('font-serif text-3xl font-bold tracking-tight', t.head)}>{it.title}</h3>
                <p className={cx('mt-3 max-w-sm text-[15px] leading-relaxed', t.body)}>{it.body}</p>
                <div className="mt-6 flex min-h-0 flex-1 flex-col">
                  <Visual item={it} />
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      {/* {(data.scopeNote || data.cta) && (
        <Reveal className="relative left-1/2 mt-8 flex w-[min(90vw,1440px)] -translate-x-1/2 flex-col items-start justify-between gap-4 rounded-2xl border border-bx-line bg-bx-tint px-6 py-5 sm:flex-row sm:items-center">
          {data.scopeNote && <p className="max-w-3xl text-sm text-bx-muted">{data.scopeNote}</p>}
          {data.cta && <Button cta={data.cta} />}
        </Reveal>
      )} */}
    </Section>
  )
}