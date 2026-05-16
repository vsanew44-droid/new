'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Calendar,
  BookOpen,
  ClipboardList,
  FileText,
  MessageSquare,
  Bell,
  Settings,
  ChevronRight,
  ChevronLeft,
  UserCheck,
  Award,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Profile } from '@/lib/types'
import { ScrollArea } from '@/components/ui/scroll-area'

interface DashboardSidebarProps {
  isOpen: boolean
  onToggle: () => void
  profile: Profile | null
}

const menuItems = [
  { 
    title: 'لوحة التحكم', 
    href: '/dashboard', 
    icon: LayoutDashboard,
    roles: ['admin', 'teacher', 'parent'],
  },
  { 
    title: 'الطلاب', 
    href: '/dashboard/students', 
    icon: GraduationCap,
    roles: ['admin', 'teacher'],
  },
  { 
    title: 'الحضور والغياب', 
    href: '/dashboard/attendance', 
    icon: UserCheck,
    roles: ['admin', 'teacher'],
  },
  { 
    title: 'الفصول الدراسية', 
    href: '/dashboard/classes', 
    icon: Users,
    roles: ['admin'],
  },
  { 
    title: 'المواد الدراسية', 
    href: '/dashboard/subjects', 
    icon: BookOpen,
    roles: ['admin'],
  },
  { 
    title: 'المعلمين', 
    href: '/dashboard/teachers', 
    icon: Users,
    roles: ['admin'],
  },
  { 
    title: 'الاختبارات', 
    href: '/dashboard/exams', 
    icon: ClipboardList,
    roles: ['admin', 'teacher'],
  },
  { 
    title: 'الدرجات', 
    href: '/dashboard/grades', 
    icon: Award,
    roles: ['admin', 'teacher', 'parent'],
  },
  { 
    title: 'التقارير', 
    href: '/dashboard/reports', 
    icon: FileText,
    roles: ['admin', 'teacher'],
  },
  { 
    title: 'الإعلانات', 
    href: '/dashboard/announcements', 
    icon: Bell,
    roles: ['admin', 'teacher', 'parent'],
  },
  { 
    title: 'الرسائل', 
    href: '/dashboard/messages', 
    icon: MessageSquare,
    roles: ['admin', 'teacher', 'parent'],
  },
  { 
    title: 'جدول الحصص', 
    href: '/dashboard/schedule', 
    icon: Calendar,
    roles: ['admin', 'teacher', 'parent'],
  },
  { 
    title: 'الإعدادات', 
    href: '/dashboard/settings', 
    icon: Settings,
    roles: ['admin'],
  },
]

export function DashboardSidebar({ isOpen, onToggle, profile }: DashboardSidebarProps) {
  const pathname = usePathname()
  const userRole = profile?.role || 'parent'

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(userRole)
  )

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 256 : 64 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed right-0 top-0 h-screen glass-card border-l border-border/50 z-40 flex flex-col"
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-border/50 px-4">
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="full-logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <span className="font-bold text-lg text-glow">شؤون الطلاب</span>
            </motion.div>
          ) : (
            <motion.div
              key="mini-logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center"
            >
              <GraduationCap className="w-6 h-6 text-primary" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-4">
        <nav className="px-3 space-y-1">
          {filteredMenuItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                  isActive
                    ? 'bg-primary/20 text-primary'
                    : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-l-full"
                    transition={{ duration: 0.2 }}
                  />
                )}
                <Icon className={cn(
                  'w-5 h-5 shrink-0',
                  isActive && 'text-primary'
                )} />
                <AnimatePresence mode="wait">
                  {isOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-sm font-medium whitespace-nowrap overflow-hidden"
                    >
                      {item.title}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary/80 hover:bg-primary text-primary-foreground flex items-center justify-center shadow-lg transition-colors"
      >
        {isOpen ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>
    </motion.aside>
  )
}
