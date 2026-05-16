import { createClient } from '@/lib/supabase/server'
import { ClassesContent } from '@/components/classes/classes-content'

export default async function ClassesPage() {
  const supabase = await createClient()

  const { data: classes } = await supabase
    .from('classes')
    .select('*, teacher:teachers(full_name)')
    .order('name')

  const { data: teachers } = await supabase
    .from('teachers')
    .select('*')

  return (
    <ClassesContent
      classes={classes || []}
      teachers={teachers || []}
    />
  )
}