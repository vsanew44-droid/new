'use client'

import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { Edit, Trash2, Mail, Phone } from 'lucide-react'
import { Student } from '@/lib/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface StudentsGridProps {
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function StudentsGrid({ students, onEdit, onDelete }: StudentsGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4"
    >
      {students.map((student) => {
        const initials = student.full_name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)

        const status = statusLabels[student.status] || statusLabels.active

        return (
          <motion.div
            key={student.id}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="bg-secondary/30 rounded-xl p-4 border border-border/30 hover:border-primary/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <Avatar className="w-14 h-14 border-2 border-primary/30">
                <AvatarImage src={student.photo_url || undefined} />
                <AvatarFallback className="bg-primary/20 text-primary text-lg">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <Badge variant={status.variant} className="text-xs">
                {status.label}
              </Badge>
            </div>

            <div className="mb-4">
              <h3 className="font-semibold">{student.full_name}</h3>
              <p className="text-sm text-muted-foreground font-mono ltr-nums">
                {student.student_code}
              </p>
              <p className="text-sm text-primary mt-1">
                {student.class?.name || 'غير محدد'}
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-1 mb-4">
              {student.email && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Mail className="w-3 h-3" />
                  <span className="truncate">{student.email}</span>
                </div>
              )}
              {student.phone && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Phone className="w-3 h-3" />
                  <span className="ltr-nums">{student.phone}</span>
                </div>
              )}
            </div>

            {/* Mini QR Code */}
            <div className="flex items-center justify-between">
              <div className="bg-white p-1 rounded">
                <QRCodeSVG
                  value={`STUDENT:${student.student_code}`}
                  size={40}
                  level="L"
                />
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => onEdit(student)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => onDelete(student.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
