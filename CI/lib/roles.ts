import { supabase } from '../../backend/src/db/supabase'

export async function getUserRoles() {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  const { data, error } = await supabase
    .from('user_roles')
    .select('roles(name)')
    .eq('user_id', user.id)

  if (error) {
    console.error('ROLE ERROR:', error)
    return []
  }

  return data.map((r: any) => r.roles.name)
}
