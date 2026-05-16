'use client'

import { useState } from 'react'
import { Plus, Search, Award } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

interface Grade {
  id: string
  student_id: string
  exam_id: string | null
  subject_id: string | null
  score: number
  max_score: number
  student?: { full_name: string }
  exam?: { name: string }
  subject?: { name: string }
}

interface Student { id: string; full_name: string }
interface Exam { id: string; name: string }
interface Subject { id: string; name: string }

interface GradesContentProps {
  grades: Grade[]
  students: Student[]
  exams: Exam[]
  subjects: Subject[]
}

export function GradesContent({ grades, students, exams, subjects }: GradesContentProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [newGrade, setNewGrade] = useState({
    student_id: '',
    exam_id: '',
    subject_id: '',
    score: 0,
    max_score: 100,
  })

  const filteredGrades = grades.filter(g =>
    g.student?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.subject?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddGrade = async () => {
    if (!newGrade.student_id || newGrade.score === 0) {
      toast.error('يرجى ملء الحقول المطلوبة')
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from('grades').insert([{
      student_id: newGrade.student_id,
      exam_id: newGrade.exam_id || null,
      subject_id: newGrade.subject_id || null,
      score: newGrade.score,
      max_score: newGrade.max_score,
    }])

    if (error) {
      toast.error('فشل إضافة الدرجة')
    } else {
      toast.success('تم إضافة الدرجة بنجاح')
      setIsDialogOpen(false)
      setNewGrade({ student_id: '', exam_id: '', subject_id: '', score: 0, max_score: 100 })
    }
    setIsLoading(false)
  }

  const getGradeColor = (score: number, max: number) => {
    const percentage = (score / max) * 100
    if (percentage >= 90) return 'bg-green-500/20 text-green-500'
    if (percentage >= 75) return 'bg-blue-500/20 text-blue-500'
    if (percentage >= 60) return 'bg-yellow-500/20 text-yellow-500'
    return 'bg-red-500/20 text-red-500'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">الدرجات</h1>
          <p className="text-muted-foreground">إدارة درجات الطلاب</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="glow-primary">
          <Plus className="w-4 h-4 ml-2" />
          إضافة درجة
        </Button>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="البحث عن درجة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الطالب</TableHead>
                <TableHead>المادة</TableHead>
                <TableHead>الاختبار</TableHead>
                <TableHead>الدرجة</TableHead>
                <TableHead>النسبة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredGrades.map((grade) => (
                <TableRow key={grade.id}>
                  <TableCell className="font-medium">{grade.student?.full_name || '-'}</TableCell>
                  <TableCell>{grade.subject?.name || '-'}</TableCell>
                  <TableCell>{grade.exam?.name || '-'}</TableCell>
                  <TableCell>{grade.score} / {grade.max_score}</TableCell>
                  <TableCell>
                    <Badge className={getGradeColor(grade.score, grade.max_score)}>
                      {Math.round((grade.score / grade.max_score) * 100)}%
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filteredGrades.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    لا توجد درجات
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="glass-card">
          <DialogHeader>
            <DialogTitle>إضافة درجة جديدة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>الطالب</Label>
              <Select onValueChange={(v) => setNewGrade({ ...newGrade, student_id: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر الطالب" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.full_name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>المادة</Label>
              <Select onValueChange={(v) => setNewGrade({ ...newGrade, subject_id: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر المادة" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>الاختبار</Label>
              <Select onValueChange={(v) => setNewGrade({ ...newGrade, exam_id: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر الاختبار" />
                </SelectTrigger>
                <SelectContent>
                  {exams.map((e) => (
                    <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>الدرجة</Label>
                <Input
                  type="number"
                  value={newGrade.score}
                  onChange={(e) => setNewGrade({ ...newGrade, score: parseFloat(e.target.value) })}
                  min={0}
                />
              </div>
              <div className="space-y-2">
                <Label>الدرجة الكبرى</Label>
                <Input
                  type="number"
                  value={newGrade.max_score}
                  onChange={(e) => setNewGrade({ ...newGrade, max_score: parseFloat(e.target.value) })}
                  min={1}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
            <Button onClick={handleAddGrade} disabled={isLoading} className="glow-primary">
              {isLoading ? 'جاري الإضافة...' : 'إضافة'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}