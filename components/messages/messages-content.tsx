'use client'

import { MessageSquare, Send, Inbox, Outbox } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { toast } from 'sonner'

interface Message {
  id: string
  sender_id: string | null
  receiver_id: string | null
  subject: string
  content: string
  created_at: string
  is_read: boolean
}

interface MessagesContentProps {
  messages: Message[]
}

export function MessagesContent({ messages }: MessagesContentProps) {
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
          <h1 className="text-2xl font-bold text-glow">الرسائل</h1>
          <p className="text-muted-foreground">إدارة الرسائل والمراسلات</p>
        </div>
        <Button className="glow-primary">
          <Send className="w-4 h-4 ml-2" />
          رسالة جديدة
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card lg:col-span-2">
          <CardHeader>
            <CardTitle>صندوق الرسائل</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-4 p-4 rounded-lg border ${
                    message.is_read ? 'border-border/50' : 'border-primary/50 bg-primary/5'
                  }`}
                >
                  <Avatar className="w-10 h-10 bg-primary/20">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{message.subject || 'بدون عنوان'}</h4>
                      {!message.is_read && (
                        <Badge className="bg-primary/20 text-primary">جديد</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {message.content}
                    </p>
                    <span className="text-xs text-muted-foreground mt-2 block">
                      {formatDate(message.created_at)}
                    </span>
                  </div>
                </div>
              ))}
              {messages.length === 0 && (
                <div className="text-center py-12">
                  <Inbox className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">لا توجد رسائل</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>إحصائيات الرسائل</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-3">
                <Inbox className="w-5 h-5 text-muted-foreground" />
                <span>الرسائل الواردة</span>
              </div>
              <Badge>{messages.length}</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-3">
                <Outbox className="w-5 h-5 text-muted-foreground" />
                <span>الرسائل المرسلة</span>
              </div>
              <Badge>0</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-muted-foreground" />
                <span>غير مقروءة</span>
              </div>
              <Badge variant="destructive">
                {messages.filter(m => !m.is_read).length}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}