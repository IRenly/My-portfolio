import { createClient } from '@supabase/supabase-js'

// Configuración de Supabase
const supabaseUrl = 'https://oegkpmicmncrcbizkxop.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lZ2twbWljbW5jcmNiaXpreG9wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxMTU3NjIsImV4cCI6MjA3NTY5MTc2Mn0.ROOPZUXR7MdE75uGJthWQyyruL1e9-LSsQ7uQ65rDbY'

// Crear cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseKey)

// Funciones para manejar likes
export const likesService = {
  // Obtener el contador de likes
  async getLikes() {
    try {
      const { data, error } = await supabase
        .from('likes')
        .select('count')
        .single()
      
      if (error) {
        console.error('Error al obtener likes:', error)
        return { count: 0 }
      }
      
      return data || { count: 0 }
    } catch (error) {
      console.error('Error al obtener likes:', error)
      return { count: 0 }
    }
  },

  // Incrementar likes
  async incrementLikes() {
    try {
      // Primero obtener el valor actual
      const { data: currentData, error: fetchError } = await supabase
        .from('likes')
        .select('count')
        .single()
      
      if (fetchError && fetchError.code !== 'PGRST116') {
        console.error('Error al obtener likes actuales:', fetchError)
        return { count: 0 }
      }
      
      const currentCount = currentData?.count || 0
      const newCount = currentCount + 1
      
      // Actualizar o insertar
      const { data, error } = await supabase
        .from('likes')
        .upsert({ 
          id: 1, // ID fijo para el contador único
          count: newCount,
          updated_at: new Date().toISOString()
        })
        .select()
        .single()
      
      if (error) {
        console.error('Error al actualizar likes:', error)
        return { count: currentCount }
      }
      
      return data
    } catch (error) {
      console.error('Error al incrementar likes:', error)
      return { count: 0 }
    }
  },

  // Decrementar likes
  async decrementLikes() {
    try {
      // Primero obtener el valor actual
      const { data: currentData, error: fetchError } = await supabase
        .from('likes')
        .select('count')
        .single()
      
      if (fetchError && fetchError.code !== 'PGRST116') {
        console.error('Error al obtener likes actuales:', fetchError)
        return { count: 0 }
      }
      
      const currentCount = currentData?.count || 0
      const newCount = Math.max(0, currentCount - 1) // No permitir valores negativos
      
      // Actualizar o insertar
      const { data, error } = await supabase
        .from('likes')
        .upsert({ 
          id: 1, // ID fijo para el contador único
          count: newCount,
          updated_at: new Date().toISOString()
        })
        .select()
        .single()
      
      if (error) {
        console.error('Error al actualizar likes:', error)
        return { count: currentCount }
      }
      
      return data
    } catch (error) {
      console.error('Error al decrementar likes:', error)
      return { count: 0 }
    }
  }
}

// Funciones para manejar actividad de Discord
export const discordActivityService = {
  // Obtener la última actividad de Discord
  async getDiscordActivity() {
    try {
      const { data, error } = await supabase
        .from('discord_activity')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()
      
      if (error) {
        console.error('Error al obtener actividad de Discord:', error)
        return null
      }
      
      return data
    } catch (error) {
      console.error('Error al obtener actividad de Discord:', error)
      return null
    }
  },

  // Actualizar actividad de Discord
  async updateDiscordActivity(activity) {
    try {
      const { data, error } = await supabase
        .from('discord_activity')
        .insert({
          username: activity.username,
          activity_type: activity.activity_type,
          activity_name: activity.activity_name,
          activity_details: activity.activity_details,
          status: activity.status,
          avatar_url: activity.avatar_url,
          created_at: new Date().toISOString()
        })
        .select()
        .single()
      
      if (error) {
        console.error('Error al actualizar actividad de Discord:', error)
        return null
      }
      
      return data
    } catch (error) {
      console.error('Error al actualizar actividad de Discord:', error)
      return null
    }
  }
}
