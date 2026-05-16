'use client'

import { useState } from 'react'
import { Plus, Search, BookOpen } from 'lucide-react'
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

interface Subject {
  id: string
  name: string
  class_id: string | null
  teacher_id: string | null
  class?: { name: string }
  teacher?: { full_name: string }
}

interface Teacher { id: string; full_name: string }
interface Class { id: string; name: string }

interface SubjectsContentProps {
  subjects: Subject[]
  teachers: Teacher[]
  classes: Class[]
}

export function SubjectsContent({ subjects, teachers, classes }: SubjectsContentProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [newSubject, setNewSubject] = useState({
    name: '',
    class_id: '',
    teacher_id: '',
  })

  const filteredSubjects = subjects.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddSubject = async () => {
    if (!newSubject.name) {
      toast.error('يرجى إدخال اسم المادة')
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from('subjects').insert([{
      name: newSubject.name,
      class_id: newSubject.class_id || null,
      teacher_id: newSubject.teacher_id || null,
    }])

    if (error) {
      toast.error('فشل إضافة المادة')
    } else {
      toast.success('تم إضافة المادة بنجاح')
      setIsDialogOpen(false)
      setNewSubject({ name: '', class_id: '', teacher_id: '' })
    }
    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">المواد الدراسية</h1>
          <p className="text-muted-foreground">إدارة المواد الدراسية وأساتذتها</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="glow-primary">
          <Plus className="w-4 h-4 ml-2" />
          إضافة مادة
        </Button>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="البحث عن مادة..."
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
                <TableHead>اسم المادة</TableHead>
                <TableHead>الفصل</TableHead>
                <TableHead>المعلم</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubjects.map((subject) => (
                <TableRow key={subject.id}>
                  <TableCell className="font-medium">{subject.name}</TableCell>
                  <TableCell>{subject.class?.name || 'غير معين'}</TableCell>
                  <TableCell>{subject.teacher?.full_name || 'غير معين'}</TableCell>
                </TableRow>
              ))}
              {filteredSubjects.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                    لا توجد مواد دراسية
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
            <DialogTitle>إضافة مادة دراسية جديدة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>اسم المادة</Label>
              <Input
                value={newSubject.name}
                onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                placeholder="مثال: الرياضيات"
              />
            </div>
            <div className="space-y-2">
              <Label>الفصل الدراسي</Label>
              <Select onValueChange={(v) => setNewSubject({ ...newSubject, class_id: v })}>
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
              <Label>المعلم</Label>
              <Select onValueChange={(v) => setNewSubject({ ...newSubject, teacher_id: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر المعلم" />
                </SelectTrigger>
                <SelectContent>
                  {teachers.map((t) => (
                    <SelectItem key={t.id} value={t.id}>{t.full_name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
            <Button onClick={handleAddSubject} disabled={isLoading} className="glow-primary">
              {isLoading ? 'جاري الإضافة...' : 'إضافة'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}