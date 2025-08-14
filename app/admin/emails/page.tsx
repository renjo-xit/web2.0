import { redirect } from "next/navigation"
import { checkAdminAccess } from "@/lib/admin"
import { createClient } from "@/lib/supabase/server"
import EmailCampaignForm from "@/components/email-campaign-form"
import EmailCampaignList from "@/components/email-campaign-list"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Zap } from "lucide-react"
import Link from "next/link"

export default async function AdminEmailsPage() {
  const { isAdmin } = await checkAdminAccess()

  if (!isAdmin) {
    redirect("/")
  }

  const supabase = createClient()

  // Fetch email campaigns
  const { data: campaigns } = await supabase
    .from("email_campaigns")
    .select("*")
    .order("created_at", { ascending: false })

  // Get user statistics for recipient selection
  const { count: totalUsers } = await supabase.from("user_profiles").select("*", { count: "exact", head: true })

  const { count: notificationUsers } = await supabase
    .from("user_profiles")
    .select("*", { count: "exact", head: true })
    .eq("email_notifications", true)

  const userStats = {
    totalUsers: totalUsers || 0,
    notificationUsers: notificationUsers || 0,
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Zap className="h-8 w-8 text-primary neon-glow" />
              <h1 className="text-2xl font-bold text-foreground neon-text">EMAIL CAMPAIGNS</h1>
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
          <h2 className="text-3xl font-bold text-foreground mb-2 neon-text">BULK EMAIL CAMPAIGNS</h2>
          <p className="text-muted-foreground">Send targeted emails to your user base</p>
        </div>

        <div className="space-y-8">
          {/* Campaign Creation Form */}
          <EmailCampaignForm userStats={userStats} />

          {/* Campaign History */}
          <EmailCampaignList campaigns={campaigns || []} />
        </div>
      </main>
    </div>
  )
}
