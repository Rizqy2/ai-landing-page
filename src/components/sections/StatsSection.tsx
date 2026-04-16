'use client'
import { useCounter } from '@/hooks/useAnimation'
import { FadeIn } from '@/components/motion/FadeIn'

interface Stat {
  value: number
  label: string
  suffix?: string
  prefix?: string
}

const defaultStats: Stat[] = [
  { value: 10000, label: 'Happy Users', suffix: '+' },
  { value: 99, label: 'Uptime', suffix: '%' },
  { value: 4.9, label: 'Rating', suffix: '/5' },
]

export function StatsSection({ stats = defaultStats }: { stats?: Stat[] }) {
  return (
    <section className="py-24 border-y border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, i) => {
            const { ref, count } = useCounter(stat.value)
            return (
              <FadeIn key={i} delay={i * 150}>
                <div ref={ref as React.RefObject<HTMLDivElement>} className="space-y-2">
                  <div className="text-5xl font-black tracking-tight">
                    {stat.prefix}{count.toLocaleString()}{stat.suffix}
                  </div>
                  <div className="text-muted-foreground text-sm uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
