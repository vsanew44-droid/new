import { createClient } from '@/lib/supabase/server'
import { ScheduleContent } from '@/components/schedule/schedule-content'

export default async function SchedulePage() {
  const supabase = await createClient()

  const { data: schedules } = await supabase
    .from('schedules')
    .select('*, class:classes(name), subject:subjects(name), teacher:teachers(full_name)')
    .order('day_of_week')

  const { data: classes } = await supabase
    .from('classes')
    .select('*')

  return (
    <ScheduleContent
      schedules={schedules || []}
      classes={classes || []}
    />
  )
}