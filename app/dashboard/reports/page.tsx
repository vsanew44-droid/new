import { createClient } from '@/lib/supabase/server'
import { ReportsContent } from '@/components/reports/reports-content'

export default async function ReportsPage() {
  const supabase = await createClient()

  const [
    { count: studentCount },
    { count: teacherCount },
    { count: classCount },
    { count: attendanceCount },
  ] = await Promise.all([
    supabase.from('students').select('*', { count: 'exact', head: true }),
    supabase.from('teachers').select('*', { count: 'exact', head: true }),
    supabase.from('classes').select('*', { count: 'exact', head: true }),
    supabase.from('attendance').select('*', { count: 'exact', head: true }),
  ])

  const stats = {
    totalStudents: studentCount || 0,
    totalTeachers: teacherCount || 0,
    totalClasses: classCount || 0,
    totalAttendance: attendanceCount || 0,
  }

  return (
    <ReportsContent stats={stats} />
  )
}