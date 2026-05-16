export type UserRole = 'admin' | 'teacher' | 'parent'

export interface Profile {
  id: string
  full_name: string
  role: UserRole
  phone: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface AcademicYear {
  id: string
  name: string
  start_date: string
  end_date: string
  is_current: boolean
  created_at: string
}

export interface Class {
  id: string
  name: string
  grade_level: string
  section: string | null
  academic_year_id: string | null
  capacity: number
  created_at: string
  academic_year?: AcademicYear
  student_count?: number
}

export interface Subject {
  id: string
  name: string
  code: string
  description: string | null
  credits: number
  created_at: string
}

export interface Teacher {
  id: string
  user_id: string | null
  employee_code: string
  full_name: string
  email: string | null
  phone: string | null
  specialization: string | null
  hire_date: string | null
  status: 'active' | 'inactive' | 'on_leave'
  created_at: string
  profile?: Profile
}

export interface Parent {
  id: string
  user_id: string | null
  full_name: string
  email: string | null
  phone: string
  address: string | null
  occupation: string | null
  created_at: string
  profile?: Profile
}

export interface Student {
  id: string
  student_code: string
  full_name: string
  full_name_ar: string | null
  date_of_birth: string | null
  gender: 'male' | 'female' | null
  nationality: string | null
  address: string | null
  phone: string | null
  email: string | null
  photo_url: string | null
  class_id: string | null
  enrollment_date: string
  status: 'active' | 'inactive' | 'graduated' | 'transferred'
  blood_type: string | null
  medical_notes: string | null
  created_at: string
  updated_at: string
  class?: Class
  parents?: StudentParent[]
}

export interface StudentParent {
  id: string
  student_id: string
  parent_id: string
  relationship: 'father' | 'mother' | 'guardian'
  is_primary: boolean
  created_at: string
  parent?: Parent
  student?: Student
}

export interface ClassSubject {
  id: string
  class_id: string
  subject_id: string
  teacher_id: string | null
  schedule: string | null
  created_at: string
  class?: Class
  subject?: Subject
  teacher?: Teacher
}

export interface Attendance {
  id: string
  student_id: string
  class_id: string
  date: string
  status: 'present' | 'absent' | 'late' | 'excused'
  notes: string | null
  recorded_by: string | null
  created_at: string
  student?: Student
  class?: Class
}

export interface Exam {
  id: string
  name: string
  subject_id: string
  class_id: string
  exam_type: 'midterm' | 'final' | 'quiz' | 'practical' | 'assignment'
  max_score: number
  exam_date: string | null
  academic_year_id: string | null
  created_by: string | null
  created_at: string
  subject?: Subject
  class?: Class
}

export interface Grade {
  id: string
  student_id: string
  exam_id: string
  score: number | null
  letter_grade: string | null
  remarks: string | null
  graded_by: string | null
  created_at: string
  student?: Student
  exam?: Exam
}

export interface Announcement {
  id: string
  title: string
  content: string
  priority: 'low' | 'normal' | 'high' | 'urgent'
  target_audience: string[]
  target_classes: string[] | null
  published_at: string
  expires_at: string | null
  created_by: string | null
  is_active: boolean
  created_at: string
  author?: Profile
}

export interface Message {
  id: string
  sender_id: string | null
  recipient_id: string | null
  subject: string
  content: string
  is_read: boolean
  parent_message_id: string | null
  created_at: string
  sender?: Profile
  recipient?: Profile
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error'
  link: string | null
  is_read: boolean
  created_at: string
}

export interface SystemSettings {
  id: string
  key: string
  value: unknown
  description: string | null
  updated_at: string
}

// Dashboard statistics
export interface DashboardStats {
  totalStudents: number
  totalTeachers: number
  totalClasses: number
  attendanceRate: number
  averageGrade: number
  pendingMessages: number
}

export interface AttendanceStats {
  present: number
  absent: number
  late: number
  excused: number
  total: number
}

export interface GradeDistribution {
  grade: string
  count: number
  percentage: number
}
