'use client'

import { useState } from 'react'
import { Plus, Search, ClipboardList } from 'lucide-react'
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

interface Exam {
  id: string
  name: string
  date: string
  class_id: string | null
  subject_id: string | null
  duration_minutes: number
  class?: { name: string }
  subject?: { name: string }
}

interface Class { id: string; name: string }
interface Subject { id: string; name: string }

interface ExamsContentProps {
  exams: Exam[]
  classes: Class[]
  subjects: Subject[]
}

export function ExamsContent({ exams, classes, subjects }: ExamsContentProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [newExam, setNewExam] = useState({
    name: '',
    date: '',
    class_id: '',
    subject_id: '',
    duration_minutes: 60,
  })

  const filteredExams = exams.filter(e =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddExam = async () => {
    if (!newExam.name || !newExam.date) {
      toast.error('يرجى ملء الحقول المطلوبة')
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from('exams').insert([{
      name: newExam.name,
      date: newExam.date,
      class_id: newExam.class_id || null,
      subject_id: newExam.subject_id || null,
      duration_minutes: newExam.duration_minutes,
    }])

    if (error) {
      toast.error('فشل إضافة الامتحان')
    } else {
      toast.success('تم إضافة الامتحان بنجاح')
      setIsDialogOpen(false)
      setNewExam({ name: '', date: '', class_id: '', subject_id: '', duration_minutes: 60 })
    }
    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">الاختبارات</h1>
          <p className="text-muted-foreground">إدارة الاختبارات والمواعيد</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="glow-primary">
          <Plus className="w-4 h-4 ml-2" />
          إضافة اختبار
        </Button>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="البحث عن اختبار..."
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
                <TableHead>اسم الاختبار</TableHead>
                <TableHead>المادة</TableHead>
                <TableHead>الفصل</TableHead>
                <TableHead>التاريخ</TableHead>
                <TableHead>المدة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredExams.map((exam) => (
                <TableRow key={exam.id}>
                  <TableCell className="font-medium">{exam.name}</TableCell>
                  <TableCell>{exam.subject?.name || '-'}</TableCell>
                  <TableCell>{exam.class?.name || '-'}</TableCell>
                  <TableCell>{exam.date}</TableCell>
                  <TableCell>{exam.duration_minutes} دقيقة</TableCell>
                </TableRow>
              ))}
              {filteredExams.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    لا توجد اختبارات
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
            <DialogTitle>إضافة اختبار جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>اسم الاختبار</Label>
              <Input
                value={newExam.name}
                onChange={(e) => setNewExam({ ...newExam, name: e.target.value })}
                placeholder="مثال: امتحان الرياضيات"
              />
            </div>
            <div className="space-y-2">
              <Label>المادة</Label>
              <Select onValueChange={(v) => setNewExam({ ...newExam, subject_id: v })}>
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
              <Label>الفصل</Label>
              <Select onValueChange={(v) => setNewExam({ ...newExam, class_id: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر الفصل" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>التاريخ</Label>
              <Input
                type="date"
                value={newExam.date}
                onChange={(e) => setNewExam({ ...newExam, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>مدة الاختبار (دقائق)</Label>
              <Input
                type="number"
                value={newExam.duration_minutes}
                onChange={(e) => setNewExam({ ...newExam, duration_minutes: parseInt(e.target.value) })}
                min={15}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
            <Button onClick={handleAddExam} disabled={isLoading} className="glow-primary">
              {isLoading ? 'جاري الإضافة...' : 'إضافة'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}