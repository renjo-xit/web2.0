import { redirect } from "next/navigation"
import { checkAdminAccess, getAdminStats } from "@/lib/admin"
import { createClient } from "@/lib/supabase/server"
import AdminStatsCard from "@/components/admin-stats-card"
import AdminFileTable from "@/components/admin-file-table"
import AdminUserTable from "@/components/admin-user-table"
import { Button } from "@/components/ui/button"
import { Users, FileText, DollarSign, MessageSquare, Zap, LogOut, Settings, Mail } from "lucide-react"
import { signOut } from "@/lib/actions"
import Link from "next/link"

export default async function AdminDashboard() {
  const { isAdmin, user } = await checkAdminAccess()

  if (!isAdmin) {
    redirect("/")
  }

  const stats = await getAdminStats()
  const supabase = createClient()

  // Fetch recent files
  const { data: recentFiles } = await supabase
    .from("files")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10)

  // Fetch users with profiles
  const { data: users } = await supabase
    .from("user_profiles")
    .select(`
      *,
      user_id
    `)
    .order("created_at", { ascending: false })
    .limit(10)

  // Get email campaign count
  const { count: emailCampaigns } = await supabase.from("email_campaigns").select("*", { count: "exact", head: true })

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Zap className="h-8 w-8 text-primary neon-glow" />
              <h1 className="text-2xl font-bold text-foreground neon-text">ADMIN CONTROL</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" className="neon-border bg-transparent">
                  <Settings className="h-4 w-4 mr-2" />
                  Main Site
                </Button>
              </Link>
              <span className="text-muted-foreground">Admin: {user?.email}</span>
              <form action={signOut}>
                <Button type="submit" variant="outline" className="neon-border bg-transparent">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2 neon-text">DASHBOARD OVERVIEW</h2>
          <p className="text-muted-foreground">Monitor and manage your file marketplace</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <AdminStatsCard title="Total Users" value={stats.totalUsers} icon={Users} description="Registered users" />
          <AdminStatsCard
            title="Total Files"
            value={stats.totalFiles}
            icon={FileText}
            description={`${stats.activeFiles} active`}
          />
          <AdminStatsCard
            title="Total Revenue"
            value={`$${stats.totalRevenue.toFixed(2)}`}
            icon={DollarSign}
            description="From all files"
          />
          <AdminStatsCard
            title="Pending Reviews"
            value={stats.pendingFeedback}
            icon={MessageSquare}
            description="Awaiting approval"
          />
          <AdminStatsCard title="Email Campaigns" value={emailCampaigns || 0} icon={Mail} description="Total sent" />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Link href="/admin/files">
            <Button className="w-full h-20 bg-primary hover:bg-primary/90 text-primary-foreground neon-glow">
              <FileText className="h-6 w-6 mr-2" />
              Manage Files
            </Button>
          </Link>
          <Link href="/admin/users">
            <Button className="w-full h-20 bg-accent hover:bg-accent/90 text-accent-foreground neon-glow">
              <Users className="h-6 w-6 mr-2" />
              Manage Users
            </Button>
          </Link>
          <Link href="/admin/feedback">
            <Button className="w-full h-20 bg-secondary hover:bg-secondary/90 text-secondary-foreground neon-glow">
              <MessageSquare className="h-6 w-6 mr-2" />
              Review Feedback
            </Button>
          </Link>
          <Link href="/admin/emails">
            <Button className="w-full h-20 bg-muted hover:bg-muted/90 text-muted-foreground neon-glow">
              <Mail className="h-6 w-6 mr-2" />
              Email Campaigns
            </Button>
          </Link>
        </div>

        {/* Recent Files */}
        <div className="mb-8">
          <AdminFileTable files={recentFiles || []} />
        </div>

        {/* Recent Users */}
        <div>
          <AdminUserTable users={users || []} />
        </div>
      </main>
    </div>
  )
}
