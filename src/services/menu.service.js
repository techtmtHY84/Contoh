import { supabase } from './supabase.service.js'

export async function findAll() {
  const { data } = await supabase
    .from('menus')
    .select('*')
    .order('created_at')

  return data
}

export async function create(menu) {
  await supabase
    .from('menus')
    .insert(menu)
}
