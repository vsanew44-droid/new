'use client'

import { FileText, Download, BarChart3, Users, GraduationCap, Calendar } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Stats {
  totalStudents: number
  totalTeachers: number
  totalClasses: number
  totalAttendance: number
}

interface ReportsContentProps {
  stats: Stats
}

export function ReportsContent({ stats }: ReportsContentProps) {
  const reports = [
    {
      title: 'تقرير الطلاب',
      description: 'قائمة بجميع الطلاب المسجلين في النظام',
      icon: GraduationCap,
      color: 'text-blue-500 bg-blue-500/20',
    },
    {
      title: 'تقرير المعلمين',
      description: 'قائمة بجميع المعلمين في النظام',
      icon: Users,
      color: 'text-green-500 bg-green-500/20',
    },
    {
      title: 'تقرير الحضور',
      description: 'سجل الحضور والغياب للفصل الدراسي',
      icon: Calendar,
      color: 'text-purple-500 bg-purple-500/20',
    },
    {
      title: 'تقرير الدرجات',
      description: 'ملخص درجات الطلاب والاختبارات',
      icon: BarChart3,
      color: 'text-orange-500 bg-orange-500/20',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-glow">التقارير</h1>
        <p className="text-muted-foreground">إنشاء وتصدير تقارير النظام</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">إجمالي الطلاب</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStudents}</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">إجمالي المعلمين</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTeachers}</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">إجمالي الفصول</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalClasses}</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">سجلات الحضور</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAttendance}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report, index) => (
          <Card key={index} className="glass-card">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${report.color}`}>
                  <report.icon className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>{report.title}</CardTitle>
                  <CardDescription>{report.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 ml-2" />
                تحميل التقرير
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}