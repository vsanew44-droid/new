'use client'

import { Bell, Plus, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

interface Announcement {
  id: string
  title: string
  content: string
  published_at: string
  author_id: string | null
  is_active: boolean
}

interface AnnouncementsContentProps {
  announcements: Announcement[]
}

export function AnnouncementsContent({ announcements }: AnnouncementsContentProps) {
  const handleAddAnnouncement = () => {
    toast.info('قريباً - إضافة إعلان جديد')
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">الإعلانات</h1>
          <p className="text-muted-foreground">إدارة الإعلانات والإشعارات</p>
        </div>
        <Button onClick={handleAddAnnouncement} className="glow-primary">
          <Plus className="w-4 h-4 ml-2" />
          إضافة إعلان
        </Button>
      </div>

      <div className="space-y-4">
        {announcements.map((announcement) => (
          <Card key={announcement.id} className="glass-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 bg-primary/20">
                    <Bell className="w-5 h-5 text-primary" />
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{announcement.title}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(announcement.published_at)}
                    </div>
                  </div>
                </div>
                {announcement.is_active && (
                  <Badge className="bg-green-500/20 text-green-500">نشط</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{announcement.content}</p>
            </CardContent>
          </Card>
        ))}
        {announcements.length === 0 && (
          <Card className="glass-card">
            <CardContent className="text-center py-12">
              <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">لا توجد إعلانات</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}