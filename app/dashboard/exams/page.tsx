import { createClient } from '@/lib/supabase/server'
import { ExamsContent } from '@/components/exams/exams-content'

export default async function ExamsPage() {
  const supabase = await createClient()

  const { data: exams } = await supabase
    .from('exams')
    .select('*, class:classes(name), subject:subjects(name)')
    .order('date', { ascending: false })

  const { data: classes } = await supabase
    .from('classes')
    .select('*')

  const { data: subjects } = await supabase
    .from('subjects')
    .select('*')

  return (
    <ExamsContent
      exams={exams || []}
      classes={classes || []}
      subjects={subjects || []}
    />
  )
}