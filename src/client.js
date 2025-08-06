import { createClient } from '@supabase/supabase-js'

const URL = 'https://wytfqdlumesnpbyxlgvh.supabase.co'
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind5dGZxZGx1bWVzbnBieXhsZ3ZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQzMzE0NTEsImV4cCI6MjA2OTkwNzQ1MX0.gGCCbBvFFwbWJvk80HLiU-_brJLkEata0rxPm9OjO04'

export const supabase = createClient(URL, API_KEY)