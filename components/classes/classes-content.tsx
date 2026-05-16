'use client'

import { useState } from 'react'
import { Plus, Search, Users, BookOpen } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

interface Class {
  id: string
  name: string
  grade_level: string
  teacher_id: string | null
  teacher?: { full_name: string }
  capacity: number
  student_count?: number
}

interface Teacher {
  id: string
  full_name: string
}

interface ClassesContentProps {
  classes: Class[]
  teachers: Teacher[]
}

export function ClassesContent({ classes, teachers }: ClassesContentProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [newClass, setNewClass] = useState({
    name: '',
    grade_level: '',
    teacher_id: '',
    capacity: 30,
  })

  const filteredClasses = classes.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.grade_level.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddClass = async () => {
    if (!newClass.name || !newClass.grade_level) {
      toast.error('يرجى ملء جميع الحقول المطلوبة')
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from('classes').insert([{
      name: newClass.name,
      grade_level: newClass.grade_level,
      teacher_id: newClass.teacher_id || null,
      capacity: newClass.capacity,
    }])

    if (error) {
      toast.error('فشل إضافة الفصل الدراسي')
    } else {
      toast.success('تم إضافة الفصل الدراسي بنجاح')
      setIsDialogOpen(false)
      setNewClass({ name: '', grade_level: '', teacher_id: '', capacity: 30 })
    }
    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">الفصول الدراسية</h1>
          <p className="text-muted-foreground">إدارة الفصول الدراسية والمعلمين</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="glow-primary">
          <Plus className="w-4 h-4 ml-2" />
          إضافة فصل دراسي
        </Button>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="البحث عن فصل دراسي..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>اسم الفصل</TableHead>
                <TableHead>المستوى</TableHead>
                <TableHead>المعلم المسؤول</TableHead>
                <TableHead>السعة</TableHead>
                <TableHead>الحالة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClasses.map((cls) => (
                <TableRow key={cls.id}>
                  <TableCell className="font-medium">{cls.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{cls.grade_level}</Badge>
                  </TableCell>
                  <TableCell>{cls.teacher?.full_name || 'غير معين'}</TableCell>
                  <TableCell>{cls.capacity}</TableCell>
                  <TableCell>
                    <Badge className="bg-green-500/20 text-green-500">نشط</Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filteredClasses.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    لا توجد فصول دراسية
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
            <DialogTitle>إضافة فصل دراسي جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>اسم الفصل</Label>
              <Input
                value={newClass.name}
                onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                placeholder="مثال: الصف الأول أ"
              />
            </div>
            <div className="space-y-2">
              <Label>المستوى الدراسي</Label>
              <Select onValueChange={(v) => setNewClass({ ...newClass, grade_level: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر المستوى" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="الصف الأول">الصف الأول</SelectItem>
                  <SelectItem value="الصف الثاني">الصف الثاني</SelectItem>
                  <SelectItem value="الصف الثالث">الصف الثالث</SelectItem>
                  <SelectItem value="الصف الرابع">الصف الرابع</SelectItem>
                  <SelectItem value="الصف الخامس">الصف الخامس</SelectItem>
                  <SelectItem value="الصف السادس">الصف السادس</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>المعلم المسؤول</Label>
              <Select onValueChange={(v) => setNewClass({ ...newClass, teacher_id: v })}>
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
            <div className="space-y-2">
              <Label>السعة</Label>
              <Input
                type="number"
                value={newClass.capacity}
                onChange={(e) => setNewClass({ ...newClass, capacity: parseInt(e.target.value) })}
                min={1}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
            <Button onClick={handleAddClass} disabled={isLoading} className="glow-primary">
              {isLoading ? 'جاري الإضافة...' : 'إضافة'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}