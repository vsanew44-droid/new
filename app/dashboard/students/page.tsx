import { createClient } from '@/lib/supabase/server'
import { StudentsContent } from '@/components/students/students-content'

export default async function StudentsPage() {
  const supabase = await createClient()

  const [
    { data: students },
    { data: classes },
  ] = await Promise.all([
    supabase
      .from('students')
      .select('*, class:classes(id, name, grade_level)')
      .order('created_at', { ascending: false }),
    supabase
      .from('classes')
      .select('id, name, grade_level')
      .order('name'),
  ])

  return (
    <StudentsContent 
      initialStudents={students || []} 
      classes={classes || []}
    />
  )
}
