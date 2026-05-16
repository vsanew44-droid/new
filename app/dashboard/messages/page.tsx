import { createClient } from '@/lib/supabase/server'
import { MessagesContent } from '@/components/messages/messages-content'

export default async function MessagesPage() {
  const supabase = await createClient()

  const { data: messages } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <MessagesContent messages={messages || []} />
  )
}