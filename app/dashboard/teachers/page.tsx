import { createClient } from '@/lib/supabase/server'
import { TeachersContent } from '@/components/teachers/teachers-content'

export default async function TeachersPage() {
  const supabase = await createClient()

  const { data: teachers } = await supabase
    .from('teachers')
    .select('*')
    .order('full_name')

  return (
    <TeachersContent teachers={teachers || []} />
  )
}