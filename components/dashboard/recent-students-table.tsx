'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Student } from '@/lib/types'

interface RecentStudentsTableProps {
  students: (Student & { class: { name: string } | null })[]
}

const statusLabels: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  active: { label: 'نشط', variant: 'default' },
  inactive: { label: 'غير نشط', variant: 'secondary' },
  graduated: { label: 'متخرج', variant: 'outline' },
  transferred: { label: 'محول', variant: 'destructive' },
}

export function RecentStudentsTable({ students }: RecentStudentsTableProps) {
  if (students.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        لا يوجد طلاب مسجلين حالياً
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border/50">
            <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">الطالب</th>
            <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">رقم الطالب</th>
            <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">الفصل</th>
            <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">الحالة</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => {
            const initials = student.full_name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)

            const status = statusLabels[student.status] || statusLabels.active

            return (
              <tr
                key={student.id}
                className="border-b border-border/30 hover:bg-secondary/30 transition-colors"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-9 h-9">
                      <AvatarImage src={student.photo_url || undefined} />
                      <AvatarFallback className="bg-primary/20 text-primary text-sm">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{student.full_name}</p>
                      {student.full_name_ar && (
                        <p className="text-xs text-muted-foreground">{student.full_name_ar}</p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="font-mono text-sm ltr-nums">{student.student_code}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm">{student.class?.name || 'غير محدد'}</span>
                </td>
                <td className="py-3 px-4">
                  <Badge variant={status.variant} className="text-xs">
                    {status.label}
                  </Badge>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
