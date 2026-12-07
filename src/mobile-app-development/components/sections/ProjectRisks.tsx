'use client'

import type { ProjectRisksData } from '../../data/types'
import { Button, EyebrowPill, Reveal } from '../ui/primitives'

export default function ProjectRisks({ data }: { data: ProjectRisksData }) {
  return (
    <section id="project-risks" className="relative overflow-hidden border-t border-bx-line bg-white py-20 lg:py-28">
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Eyebrow, Heading & Modal CTA */}
          <Reveal className="lg:col-span-5">
            <EyebrowPill e={data.eyebrow} />
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.14] tracking-tight text-bx-ink sm:text-4xl lg:text-[46px]">
              {data.title}
            </h2>
            <div className="mt-8">
              <Button cta={data.cta} size="lg" />
            </div>
          </Reveal>

          {/* Right: Editorial Scope Risk Narrative */}
          <Reveal delay={0.1} className="space-y-5 lg:col-span-7">
            {data.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === data.paragraphs.length - 1
                    ? 'rounded-2xl border border-bx-primary/25 bg-bx-tint p-6 text-base font-medium leading-relaxed text-bx-ink sm:text-lg'
                    : 'text-base leading-relaxed text-bx-muted sm:text-lg'
                }
              >
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
