'use client'

import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import {
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  QrCode,
  FileText,
  Mail,
} from 'lucide-react'
import { Student } from '@/lib/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

interface StudentsTableProps {
  students: (Student & { class: { id: string; name: string; grade_level: string } | null })[]
  onEdit: (student: Student) => void
  onDelete: (studentId: string) => void
}

const statusLabels: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  active: { label: 'نشط', variant: 'default' },
  inactive: { label: 'غير نشط', variant: 'secondary' },
  graduated: { label: 'متخرج', variant: 'outline' },
  transferred: { label: 'محول', variant: 'destructive' },
}

const genderLabels: Record<string, string> = {
  male: 'ذكر',
  female: 'أنثى',
}

export function StudentsTable({ students, onEdit, onDelete }: StudentsTableProps) {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [showQRDialog, setShowQRDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const supabase = createClient()

  const handleDelete = async () => {
    if (!selectedStudent) return
    
    setIsDeleting(true)
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', selectedStudent.id)

      if (error) throw error

      onDelete(selectedStudent.id)
      setShowDeleteDialog(false)
    } catch (error) {
      toast.error('حدث خطأ أثناء حذف الطالب')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-secondary/50">
            <tr>
              <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">الطالب</th>
              <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">رقم الطالب</th>
              <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">الفصل</th>
              <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">الجنس</th>
              <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">الحالة</th>
              <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">تاريخ التسجيل</th>
              <th className="text-center py-4 px-4 text-sm font-medium text-muted-foreground">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const initials = student.full_name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)

              const status = statusLabels[student.status] || statusLabels.active

              return (
                <tr
                  key={student.id}
                  className="border-b border-border/30 hover:bg-secondary/20 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10 border-2 border-primary/30">
                        <AvatarImage src={student.photo_url || undefined} />
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{student.full_name}</p>
                        {student.email && (
                          <p className="text-xs text-muted-foreground">{student.email}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-mono text-sm ltr-nums bg-secondary/50 px-2 py-1 rounded">
                      {student.student_code}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm">{student.class?.name || 'غير محدد'}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm">
                      {student.gender ? genderLabels[student.gender] : '-'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm ltr-nums">
                      {new Date(student.enrollment_date).toLocaleDateString('ar-SA')}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="glass-card">
                        <DropdownMenuLabel>الإجراءات</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedStudent(student)
                            setShowQRDialog(true)
                          }}
                        >
                          <QrCode className="w-4 h-4 ml-2" />
                          عرض QR Code
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEdit(student)}>
                          <Edit className="w-4 h-4 ml-2" />
                          تعديل
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <FileText className="w-4 h-4 ml-2" />
                          عرض التقرير
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => {
                            setSelectedStudent(student)
                            setShowDeleteDialog(true)
                          }}
                        >
                          <Trash2 className="w-4 h-4 ml-2" />
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* QR Code Dialog */}
      <Dialog open={showQRDialog} onOpenChange={setShowQRDialog}>
        <DialogContent className="glass-card sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">بطاقة الطالب</DialogTitle>
          </DialogHeader>
          {selectedStudent && (
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="bg-white p-4 rounded-xl">
                <QRCodeSVG
                  value={`STUDENT:${selectedStudent.student_code}`}
                  size={180}
                  level="H"
                  includeMargin
                />
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">{selectedStudent.full_name}</p>
                <p className="font-mono text-primary ltr-nums">{selectedStudent.student_code}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedStudent.class?.name || 'غير محدد'}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="glass-card">
          <AlertDialogHeader>
            <AlertDialogTitle>تأكيد الحذف</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف الطالب &quot;{selectedStudent?.full_name}&quot;؟
              لا يمكن التراجع عن هذا الإجراء.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? 'جاري الحذف...' : 'حذف'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
