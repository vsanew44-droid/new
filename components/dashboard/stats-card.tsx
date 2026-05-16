'use client'

import { motion } from 'framer-motion'
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  color?: 'primary' | 'accent' | 'chart-1' | 'chart-2' | 'chart-3' | 'chart-4' | 'chart-5'
}

const colorClasses = {
  primary: {
    bg: 'bg-primary/20',
    text: 'text-primary',
    glow: 'shadow-[0_0_20px_rgba(100,200,220,0.3)]',
  },
  accent: {
    bg: 'bg-accent/20',
    text: 'text-accent',
    glow: 'shadow-[0_0_20px_rgba(120,220,240,0.3)]',
  },
  'chart-1': {
    bg: 'bg-chart-1/20',
    text: 'text-chart-1',
    glow: 'shadow-[0_0_20px_rgba(100,200,220,0.3)]',
  },
  'chart-2': {
    bg: 'bg-chart-2/20',
    text: 'text-chart-2',
    glow: 'shadow-[0_0_20px_rgba(100,180,155,0.3)]',
  },
  'chart-3': {
    bg: 'bg-chart-3/20',
    text: 'text-chart-3',
    glow: 'shadow-[0_0_20px_rgba(220,180,80,0.3)]',
  },
  'chart-4': {
    bg: 'bg-chart-4/20',
    text: 'text-chart-4',
    glow: 'shadow-[0_0_20px_rgba(150,100,220,0.3)]',
  },
  'chart-5': {
    bg: 'bg-chart-5/20',
    text: 'text-chart-5',
    glow: 'shadow-[0_0_20px_rgba(220,100,100,0.3)]',
  },
}

export function StatsCard({ title, value, icon: Icon, trend, color = 'primary' }: StatsCardProps) {
  const colors = colorClasses[color]

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'glass-card rounded-xl p-6 relative overflow-hidden',
        colors.glow
      )}
    >
      {/* Background Glow Effect */}
      <div className={cn(
        'absolute -top-10 -left-10 w-32 h-32 rounded-full blur-3xl opacity-30',
        colors.bg
      )} />

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div className={cn('p-3 rounded-xl', colors.bg)}>
            <Icon className={cn('w-6 h-6', colors.text)} />
          </div>
          {trend && (
            <div className={cn(
              'flex items-center gap-1 text-sm',
              trend.isPositive ? 'text-success' : 'text-destructive'
            )}>
              {trend.isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="ltr-nums">{trend.value}%</span>
            </div>
          )}
        </div>

        <div className="mt-4">
          <p className="text-3xl font-bold ltr-nums">{value}</p>
          <p className="text-sm text-muted-foreground mt-1">{title}</p>
        </div>
      </div>
    </motion.div>
  )
}
