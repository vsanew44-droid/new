'use client'

import { motion } from 'framer-motion'
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp,
  Clock,
  Bell,
  Calendar,
  ArrowUpRight,
} from 'lucide-react'
import { StatsCard } from './stats-card'
import { AttendanceChart } from './attendance-chart'
import { CircularProgress } from './circular-progress'
import { RecentStudentsTable } from './recent-students-table'
import { AnnouncementCard } from './announcement-card'
import { Student, Announcement } from '@/lib/types'

interface DashboardContentProps {
  stats: {
    totalStudents: number
    totalTeachers: number
    totalClasses: number
    attendanceRate: number
  }
  attendanceStats: {
    present: number
    absent: number
    late: number
    excused: number
    total: number
  }
  recentStudents: (Student & { class: { name: string } | null })[]
  announcements: Announcement[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function DashboardContent({ 
  stats, 
  attendanceStats, 
  recentStudents, 
  announcements 
}: DashboardContentProps) {
  const today = new Date()
  const formattedDate = today.toLocaleDateString('ar-SA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">لوحة التحكم</h1>
          <p className="text-muted-foreground flex items-center gap-2 mt-1">
            <Calendar className="w-4 h-4" />
            {formattedDate}
          </p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="إجمالي الطلاب"
          value={stats.totalStudents}
          icon={GraduationCap}
          trend={{ value: 12, isPositive: true }}
          color="primary"
        />
        <StatsCard
          title="إجمالي المعلمين"
          value={stats.totalTeachers}
          icon={Users}
          trend={{ value: 3, isPositive: true }}
          color="accent"
        />
        <StatsCard
          title="الفصول الدراسية"
          value={stats.totalClasses}
          icon={BookOpen}
          color="chart-2"
        />
        <StatsCard
          title="نسبة الحضور اليوم"
          value={`${stats.attendanceRate}%`}
          icon={TrendingUp}
          trend={{ value: 5, isPositive: true }}
          color="chart-3"
        />
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Overview */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">نظرة عامة على الحضور</h2>
            <span className="text-sm text-muted-foreground">آخر 7 أيام</span>
          </div>
          <AttendanceChart />
        </div>

        {/* Today's Attendance Circular */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-6">حضور اليوم</h2>
          <div className="flex flex-col items-center">
            <CircularProgress 
              value={stats.attendanceRate} 
              size={180}
              strokeWidth={12}
            />
            <div className="grid grid-cols-2 gap-4 mt-6 w-full">
              <div className="text-center p-3 rounded-lg bg-success/10">
                <p className="text-2xl font-bold text-success ltr-nums">{attendanceStats.present}</p>
                <p className="text-xs text-muted-foreground">حاضر</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-destructive/10">
                <p className="text-2xl font-bold text-destructive ltr-nums">{attendanceStats.absent}</p>
                <p className="text-xs text-muted-foreground">غائب</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-warning/10">
                <p className="text-2xl font-bold text-warning ltr-nums">{attendanceStats.late}</p>
                <p className="text-xs text-muted-foreground">متأخر</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-primary/10">
                <p className="text-2xl font-bold text-primary ltr-nums">{attendanceStats.excused}</p>
                <p className="text-xs text-muted-foreground">مستأذن</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Students */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">آخر الطلاب المسجلين</h2>
            <a 
              href="/dashboard/students" 
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              عرض الكل
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          <RecentStudentsTable students={recentStudents} />
        </div>

        {/* Announcements */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              الإعلانات
            </h2>
          </div>
          <div className="space-y-4">
            {announcements.length > 0 ? (
              announcements.map((announcement) => (
                <AnnouncementCard key={announcement.id} announcement={announcement} />
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">
                لا توجد إعلانات حالياً
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
