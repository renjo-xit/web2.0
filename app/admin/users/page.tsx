import { redirect } from "next/navigation"
import { checkAdminAccess } from "@/lib/admin"
import { createClient } from "@/lib/supabase/server"
import AdminUserTable from "@/components/admin-user-table"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Zap } from "lucide-react"
import Link from "next/link"

export default async function AdminUsersPage() {
  const { isAdmin } = await checkAdminAccess()

  if (!isAdmin) {
    redirect("/")
  }

  const supabase = createClient()

  // Fetch all users with profiles
  const { data: users } = await supabase
    .from("user_profiles")
    .select(`
      *,
      user_id
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Zap className="h-8 w-8 text-primary neon-glow" />
              <h1 className="text-2xl font-bold text-foreground neon-text">USER MANAGEMENT</h1>
            </div>
            <Link href="/admin">
              <Button variant="outline" className="neon-border bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2 neon-text">ALL USERS</h2>
          <p className="text-muted-foreground">Manage user accounts and permissions</p>
        </div>

        <AdminUserTable users={users || []} />
      </main>
    </div>
  )
}
