'use client'

import { formatDistanceToNow } from 'date-fns'
import { ar } from 'date-fns/locale'
import { AlertCircle, Info, AlertTriangle, Megaphone } from 'lucide-react'
import { Announcement } from '@/lib/types'
import { cn } from '@/lib/utils'

interface AnnouncementCardProps {
  announcement: Announcement
}

const priorityConfig: Record<string, { icon: typeof Info; className: string }> = {
  low: { icon: Info, className: 'text-muted-foreground bg-muted/50' },
  normal: { icon: Megaphone, className: 'text-primary bg-primary/20' },
  high: { icon: AlertTriangle, className: 'text-warning bg-warning/20' },
  urgent: { icon: AlertCircle, className: 'text-destructive bg-destructive/20' },
}

export function AnnouncementCard({ announcement }: AnnouncementCardProps) {
  const config = priorityConfig[announcement.priority] || priorityConfig.normal
  const Icon = config.icon

  const timeAgo = formatDistanceToNow(new Date(announcement.published_at), {
    addSuffix: true,
    locale: ar,
  })

  return (
    <div className="p-4 rounded-lg bg-secondary/30 border border-border/30 hover:bg-secondary/50 transition-colors">
      <div className="flex items-start gap-3">
        <div className={cn('p-2 rounded-lg shrink-0', config.className)}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm line-clamp-1">{announcement.title}</h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
            {announcement.content}
          </p>
          <p className="text-xs text-muted-foreground mt-2">{timeAgo}</p>
        </div>
      </div>
    </div>
  )
}
