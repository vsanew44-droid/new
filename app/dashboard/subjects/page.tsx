import { createClient } from '@/lib/supabase/server'
import { SubjectsContent } from '@/components/subjects/subjects-content'

export default async function SubjectsPage() {
  const supabase = await createClient()

  const { data: subjects } = await supabase
    .from('subjects')
    .select('*, teacher:teachers(full_name), class:class:classes(name)')
    .order('name')

  const { data: teachers } = await supabase
    .from('teachers')
    .select('*')

  const { data: classes } = await supabase
    .from('classes')
    .select('*')

  return (
    <SubjectsContent
      subjects={subjects || []}
      teachers={teachers || []}
      classes={classes || []}
    />
  )
}