import { createClient } from '@/lib/supabase/server'
import { AnnouncementsContent } from '@/components/announcements/announcements-content'

export default async function AnnouncementsPage() {
  const supabase = await createClient()

  const { data: announcements } = await supabase
    .from('announcements')
    .select('*')
    .eq('is_active', true)
    .order('published_at', { ascending: false })

  return (
    <AnnouncementsContent announcements={announcements || []} />
  )
}