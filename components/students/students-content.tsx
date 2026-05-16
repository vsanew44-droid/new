'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Grid3X3,
  List,
  RefreshCw,
} from 'lucide-react'
import { Student, Class } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StudentsTable } from './students-table'
import { StudentsGrid } from './students-grid'
import { StudentDialog } from './student-dialog'
import { toast } from 'sonner'

interface StudentsContentProps {
  initialStudents: (Student & { class: { id: string; name: string; grade_level: string } | null })[]
  classes: { id: string; name: string; grade_level: string }[]
}

export function StudentsContent({ initialStudents, classes }: StudentsContentProps) {
  const [students, setStudents] = useState(initialStudents)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClass, setSelectedClass] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)

  // Filter students
  const filteredStudents = students.filter((student) => {
    const matchesSearch = 
      student.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.student_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (student.full_name_ar && student.full_name_ar.includes(searchQuery))

    const matchesClass = selectedClass === 'all' || student.class_id === selectedClass
    const matchesStatus = selectedStatus === 'all' || student.status === selectedStatus

    return matchesSearch && matchesClass && matchesStatus
  })

  const handleAddStudent = () => {
    setSelectedStudent(null)
    setIsDialogOpen(true)
  }

  const handleEditStudent = (student: Student) => {
    setSelectedStudent(student)
    setIsDialogOpen(true)
  }

  const handleStudentSaved = (savedStudent: Student & { class: { id: string; name: string; grade_level: string } | null }) => {
    if (selectedStudent) {
      // Update existing
      setStudents(students.map((s) => (s.id === savedStudent.id ? savedStudent : s)))
      toast.success('تم تحديث بيانات الطالب بنجاح')
    } else {
      // Add new
      setStudents([savedStudent, ...students])
      toast.success('تم إضافة الطالب بنجاح')
    }
    setIsDialogOpen(false)
  }

  const handleDeleteStudent = (studentId: string) => {
    setStudents(students.filter((s) => s.id !== studentId))
    toast.success('تم حذف الطالب بنجاح')
  }

  const handleExport = () => {
    toast.info('جاري تصدير البيانات...')
    // Export logic would go here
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
          <h1 className="text-2xl font-bold text-glow">إدارة الطلاب</h1>
          <p className="text-muted-foreground mt-1">
            إجمالي الطلاب: <span className="text-foreground font-medium ltr-nums">{students.length}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="w-4 h-4 ml-2" />
            تصدير
          </Button>
          <Button onClick={handleAddStudent} className="glow-primary">
            <Plus className="w-4 h-4 ml-2" />
            إضافة طالب
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="بحث بالاسم أو رقم الطالب..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 bg-secondary/50"
            />
          </div>

          {/* Class Filter */}
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-full lg:w-48 bg-secondary/50">
              <SelectValue placeholder="الفصل" />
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

          {/* Status Filter */}
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full lg:w-40 bg-secondary/50">
              <SelectValue placeholder="الحالة" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الحالات</SelectItem>
              <SelectItem value="active">نشط</SelectItem>
              <SelectItem value="inactive">غير نشط</SelectItem>
              <SelectItem value="graduated">متخرج</SelectItem>
              <SelectItem value="transferred">محول</SelectItem>
            </SelectContent>
          </Select>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 p-1 bg-secondary/50 rounded-lg">
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('table')}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Students List */}
      <div className="glass-card rounded-xl overflow-hidden">
        {viewMode === 'table' ? (
          <StudentsTable
            students={filteredStudents}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        ) : (
          <StudentsGrid
            students={filteredStudents}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        )}

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">لا يوجد طلاب مطابقين للبحث</p>
          </div>
        )}
      </div>

      {/* Student Dialog */}
      <StudentDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        student={selectedStudent}
        classes={classes}
        onSave={handleStudentSaved}
      />
    </motion.div>
  )
}
