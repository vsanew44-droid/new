'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'
import {
  Calendar as CalendarIcon,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Save,
  Download,
  Users,
} from 'lucide-react'
import { Attendance } from '@/lib/types'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface AttendanceContentProps {
  classes: { id: string; name: string; grade_level: string }[]
  students: { id: string; full_name: string; student_code: string; class_id: string | null; photo_url: string | null }[]
  todayAttendance: Attendance[]
}

type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused'

const statusConfig: Record<AttendanceStatus, { label: string; icon: typeof CheckCircle; className: string }> = {
  present: { label: 'حاضر', icon: CheckCircle, className: 'bg-success/20 text-success border-success/50' },
  absent: { label: 'غائب', icon: XCircle, className: 'bg-destructive/20 text-destructive border-destructive/50' },
  late: { label: 'متأخر', icon: Clock, className: 'bg-warning/20 text-warning border-warning/50' },
  excused: { label: 'مستأذن', icon: AlertCircle, className: 'bg-primary/20 text-primary border-primary/50' },
}

export function AttendanceContent({ classes, students, todayAttendance }: AttendanceContentProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedClass, setSelectedClass] = useState<string>('all')
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, AttendanceStatus>>(() => {
    const initial: Record<string, AttendanceStatus> = {}
    todayAttendance.forEach((record) => {
      initial[record.student_id] = record.status as AttendanceStatus
    })
    return initial
  })
  const [isSaving, setIsSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const supabase = createClient()

  // Filter students by class
  const filteredStudents = useMemo(() => {
    if (selectedClass === 'all') return students
    return students.filter((s) => s.class_id === selectedClass)
  }, [students, selectedClass])

  // Calculate stats
  const stats = useMemo(() => {
    const total = filteredStudents.length
    const present = filteredStudents.filter((s) => attendanceRecords[s.id] === 'present').length
    const absent = filteredStudents.filter((s) => attendanceRecords[s.id] === 'absent').length
    const late = filteredStudents.filter((s) => attendanceRecords[s.id] === 'late').length
    const excused = filteredStudents.filter((s) => attendanceRecords[s.id] === 'excused').length
    const notRecorded = total - present - absent - late - excused

    return { total, present, absent, late, excused, notRecorded }
  }, [filteredStudents, attendanceRecords])

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceRecords((prev) => ({
      ...prev,
      [studentId]: status,
    }))
    setHasChanges(true)
  }

  const handleMarkAll = (status: AttendanceStatus) => {
    const newRecords: Record<string, AttendanceStatus> = { ...attendanceRecords }
    filteredStudents.forEach((student) => {
      newRecords[student.id] = status
    })
    setAttendanceRecords(newRecords)
    setHasChanges(true)
  }

  const handleSave = async () => {
    setIsSaving(true)

    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd')
      const classId = selectedClass !== 'all' ? selectedClass : null

      // Prepare records to upsert
      const records = filteredStudents
        .filter((s) => attendanceRecords[s.id])
        .map((student) => ({
          student_id: student.id,
          class_id: student.class_id,
          date: dateStr,
          status: attendanceRecords[student.id],
        }))

      if (records.length === 0) {
        toast.warning('لا توجد سجلات للحفظ')
        return
      }

      // Delete existing records for this date and students
      const studentIds = records.map((r) => r.student_id)
      await supabase
        .from('attendance')
        .delete()
        .eq('date', dateStr)
        .in('student_id', studentIds)

      // Insert new records
      const { error } = await supabase.from('attendance').insert(records)

      if (error) throw error

      toast.success('تم حفظ سجل الحضور بنجاح')
      setHasChanges(false)
    } catch (error: any) {
      toast.error('حدث خطأ أثناء الحفظ', {
        description: error.message,
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-glow">سجل الحضور والغياب</h1>
          <p className="text-muted-foreground mt-1">
            تسجيل ومتابعة حضور الطلاب اليومي
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 ml-2" />
            تصدير
          </Button>
          <Button
            onClick={handleSave}
            disabled={!hasChanges || isSaving}
            className="glow-primary"
          >
            <Save className="w-4 h-4 ml-2" />
            {isSaving ? 'جاري الحفظ...' : 'حفظ'}
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Date Picker */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full md:w-64 justify-start bg-secondary/50"
              >
                <CalendarIcon className="ml-2 h-4 w-4" />
                {format(selectedDate, 'EEEE، d MMMM yyyy', { locale: ar })}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 glass-card" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          {/* Class Filter */}
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-full md:w-64 bg-secondary/50">
              <SelectValue placeholder="اختر الفصل" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الفصول</SelectItem>
              {classes.map((cls) => (
                <SelectItem key={cls.id} value={cls.id}>
                  {cls.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 mr-auto">
            <span className="text-sm text-muted-foreground">تحديد الكل:</span>
            {(Object.keys(statusConfig) as AttendanceStatus[]).map((status) => {
              const config = statusConfig[status]
              const Icon = config.icon
              return (
                <Button
                  key={status}
                  variant="outline"
                  size="sm"
                  onClick={() => handleMarkAll(status)}
                  className={cn('gap-1', config.className)}
                >
                  <Icon className="w-4 h-4" />
                  {config.label}
                </Button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="glass-card rounded-xl p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <p className="text-2xl font-bold ltr-nums">{stats.total}</p>
          <p className="text-xs text-muted-foreground">إجمالي الطلاب</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center border-success/30">
          <div className="flex items-center justify-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-success" />
          </div>
          <p className="text-2xl font-bold text-success ltr-nums">{stats.present}</p>
          <p className="text-xs text-muted-foreground">حاضر</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center border-destructive/30">
          <div className="flex items-center justify-center gap-2 mb-2">
            <XCircle className="w-5 h-5 text-destructive" />
          </div>
          <p className="text-2xl font-bold text-destructive ltr-nums">{stats.absent}</p>
          <p className="text-xs text-muted-foreground">غائب</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center border-warning/30">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-warning" />
          </div>
          <p className="text-2xl font-bold text-warning ltr-nums">{stats.late}</p>
          <p className="text-xs text-muted-foreground">متأخر</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center border-primary/30">
          <div className="flex items-center justify-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5 text-primary" />
          </div>
          <p className="text-2xl font-bold text-primary ltr-nums">{stats.excused}</p>
          <p className="text-xs text-muted-foreground">مستأذن</p>
        </div>
      </div>

      {/* Students List */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">الطالب</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">رقم الطالب</th>
                <th className="text-center py-4 px-4 text-sm font-medium text-muted-foreground">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                const currentStatus = attendanceRecords[student.id]
                const initials = student.full_name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)

                return (
                  <tr
                    key={student.id}
                    className="border-b border-border/30 hover:bg-secondary/20 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-9 h-9">
                          <AvatarImage src={student.photo_url || undefined} />
                          <AvatarFallback className="bg-primary/20 text-primary text-sm">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{student.full_name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-mono text-sm ltr-nums">{student.student_code}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        {(Object.keys(statusConfig) as AttendanceStatus[]).map((status) => {
                          const config = statusConfig[status]
                          const Icon = config.icon
                          const isSelected = currentStatus === status

                          return (
                            <button
                              key={status}
                              onClick={() => handleStatusChange(student.id, status)}
                              className={cn(
                                'p-2 rounded-lg border transition-all',
                                isSelected
                                  ? config.className
                                  : 'border-border/50 text-muted-foreground hover:bg-secondary/50'
                              )}
                              title={config.label}
                            >
                              <Icon className="w-5 h-5" />
                            </button>
                          )
                        })}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">لا يوجد طلاب في هذا الفصل</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}
