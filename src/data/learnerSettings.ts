import type { User } from '@supabase/supabase-js'

export function learnerSettings(user: User | null | undefined) {
  const meta = user?.user_metadata ?? {}
  const preferred = [meta.atlas_display_name, meta.given_name, meta.full_name].find(value => typeof value === 'string' && value.trim())
  const goal = meta.atlas_weekly_minutes
  return {
    name: typeof preferred === 'string' ? preferred.trim() : '',
    weeklyGoal: Number.isInteger(goal) && goal >= 5 && goal <= 10080 ? Number(goal) : 60,
    revealAnswers: meta.atlas_review_reveal === true,
  }
}
