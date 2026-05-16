import { createClient } from '@/lib/supabase/server'
import { GradesContent } from '@/components/grades/grades-content'

export default async function GradesPage() {
  const supabase = await createClient()

  const { data: grades } = await supabase
    .from('grades')
    .select('*, student:students(full_name), exam:exams(name), subject:subjects(name)')
    .order('created_at', { ascending: false })

  const { data: students } = await supabase
    .from('students')
    .select('*')

  const { data: exams } = await supabase
    .from('exams')
    .select('*')

  const { data: subjects } = await supabase
    .from('subjects')
    .select('*')

  return (
    <GradesContent
      grades={grades || []}
      students={students || []}
      exams={exams || []}
      subjects={subjects || []}
    />
  )
}