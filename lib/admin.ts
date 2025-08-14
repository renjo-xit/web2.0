import { createClient } from "@/lib/supabase/server"

export async function checkAdminAccess() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { isAdmin: false, user: null }
  }

  // Check if user has admin privileges
  const { data: profile } = await supabase.from("user_profiles").select("is_admin").eq("user_id", user.id).single()

  return {
    isAdmin: profile?.is_admin || false,
    user,
  }
}

export async function getAdminStats() {
  const supabase = createClient()

  // Get total users count
  const { count: totalUsers } = await supabase.from("user_profiles").select("*", { count: "exact", head: true })

  // Get total files count
  const { count: totalFiles } = await supabase.from("files").select("*", { count: "exact", head: true })

  // Get active files count
  const { count: activeFiles } = await supabase
    .from("files")
    .select("*", { count: "exact", head: true })
    .eq("is_active", true)

  // Get pending feedback count
  const { count: pendingFeedback } = await supabase
    .from("feedback")
    .select("*", { count: "exact", head: true })
    .eq("is_approved", false)

  // Get total revenue (sum of all file prices)
  const { data: revenueData } = await supabase.from("files").select("price").eq("is_active", true)

  const totalRevenue = revenueData?.reduce((sum, file) => sum + file.price, 0) || 0

  return {
    totalUsers: totalUsers || 0,
    totalFiles: totalFiles || 0,
    activeFiles: activeFiles || 0,
    pendingFeedback: pendingFeedback || 0,
    totalRevenue,
  }
}
