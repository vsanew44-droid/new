import { createClient } from '@/lib/supabase/server'
import { DashboardContent } from '@/components/dashboard/dashboard-content'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Fetch dashboard statistics
  const [
    { count: studentCount },
    { count: teacherCount },
    { count: classCount },
    { data: recentStudents },
    { data: todayAttendance },
    { data: announcements },
  ] = await Promise.all([
    supabase.from('students').select('*', { count: 'exact', head: true }),
    supabase.from('teachers').select('*', { count: 'exact', head: true }),
    supabase.from('classes').select('*', { count: 'exact', head: true }),
    supabase.from('students').select('*, class:classes(name)').order('created_at', { ascending: false }).limit(5),
    supabase.from('attendance').select('status').eq('date', new Date().toISOString().split('T')[0]),
    supabase.from('announcements').select('*').eq('is_active', true).order('published_at', { ascending: false }).limit(3),
  ])

  // Calculate attendance stats
  const attendanceStats = {
    present: todayAttendance?.filter(a => a.status === 'present').length || 0,
    absent: todayAttendance?.filter(a => a.status === 'absent').length || 0,
    late: todayAttendance?.filter(a => a.status === 'late').length || 0,
    excused: todayAttendance?.filter(a => a.status === 'excused').length || 0,
    total: todayAttendance?.length || 0,
  }

  const stats = {
    totalStudents: studentCount || 0,
    totalTeachers: teacherCount || 0,
    totalClasses: classCount || 0,
    attendanceRate: attendanceStats.total > 0 
      ? Math.round((attendanceStats.present / attendanceStats.total) * 100) 
      : 0,
  }

  return (
    <DashboardContent 
      stats={stats}
      attendanceStats={attendanceStats}
      recentStudents={recentStudents || []}
      announcements={announcements || []}
    />
  )
}
