'use client'

import { Calendar, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useState } from 'react'

interface Schedule {
  id: string
  day_of_week: number
  period: number
  class_id: string | null
  subject_id: string | null
  teacher_id: string | null
  class?: { name: string }
  subject?: { name: string }
  teacher?: { full_name: string }
}

interface Class { id: string; name: string }

interface ScheduleContentProps {
  schedules: Schedule[]
  classes: Class[]
}

const days = [
  { id: 0, name: 'الأحد' },
  { id: 1, name: 'الاثنين' },
  { id: 2, name: 'الثلاثاء' },
  { id: 3, name: 'الأربعاء' },
  { id: 4, name: 'الخميس' },
  { id: 5, name: 'الجمعة' },
  { id: 6, name: 'السبت' },
]

const periods = [
  { id: 1, time: '7:00 - 7:45' },
  { id: 2, time: '7:45 - 8:30' },
  { id: 3, time: '8:30 - 9:15' },
  { id: 4, time: '9:15 - 10:00' },
  { id: 5, time: '10:00 - 10:30' },
  { id: 6, time: '10:30 - 11:15' },
  { id: 7, time: '11:15 - 12:00' },
]

export function ScheduleContent({ schedules, classes }: ScheduleContentProps) {
  const [selectedClass, setSelectedClass] = useState<string>('')

  const filteredSchedules = selectedClass
    ? schedules.filter(s => s.class_id === selectedClass)
    : schedules

  const getScheduleByDayAndPeriod = (day: number, period: number) => {
    return filteredSchedules.find(
      s => s.day_of_week === day && s.period === period
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">جدول الحصص</h1>
          <p className="text-muted-foreground">عرض جدول الحصص الأسبوعي</p>
        </div>
        <Select onValueChange={setSelectedClass}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="اختر الفصل" />
          </SelectTrigger>
          <SelectContent>
            {classes.map((c) => (
              <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="glass-card overflow-x-auto">
        <CardContent className="p-0">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-8 border-b border-border/50">
              <div className="p-4 font-medium text-center text-muted-foreground">الفترة</div>
              {days.map((day) => (
                <div key={day.id} className="p-4 font-medium text-center border-r border-border/50">
                  {day.name}
                </div>
              ))}
            </div>

            {periods.map((period) => (
              <div key={period.id} className="grid grid-cols-8 border-b border-border/50">
                <div className="p-4 text-center border-r border-border/50">
                  <div className="font-medium">{period.id}</div>
                  <div className="text-xs text-muted-foreground">{period.time}</div>
                </div>
                {days.map((day) => {
                  const schedule = getScheduleByDayAndPeriod(day.id, period.id)
                  return (
                    <div key={`${day.id}-${period.id}`} className="p-2 border-r border-border/50 min-h-[80px]">
                      {schedule ? (
                        <div className="bg-primary/10 rounded-lg p-2 text-center">
                          <div className="font-medium text-sm">{schedule.subject?.name}</div>
                          <div className="text-xs text-muted-foreground">{schedule.teacher?.full_name}</div>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                          -
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {schedules.length === 0 && (
        <Card className="glass-card">
          <CardContent className="text-center py-12">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">لا يوجد جدول حصص</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}