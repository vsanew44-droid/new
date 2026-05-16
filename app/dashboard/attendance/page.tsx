import { createClient } from '@/lib/supabase/server'
import { AttendanceContent } from '@/components/attendance/attendance-content'

export default async function AttendancePage() {
  const supabase = await createClient()

  const today = new Date().toISOString().split('T')[0]

  const [
    { data: classes },
    { data: students },
    { data: todayAttendance },
  ] = await Promise.all([
    supabase.from('classes').select('id, name, grade_level').order('name'),
    supabase.from('students').select('id, full_name, student_code, class_id, photo_url').eq('status', 'active'),
    supabase.from('attendance').select('*').eq('date', today),
  ])

  return (
    <AttendanceContent
      classes={classes || []}
      students={students || []}
      todayAttendance={todayAttendance || []}
    />
  )
}
