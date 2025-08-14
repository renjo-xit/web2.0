import { redirect } from "next/navigation"
import { checkAdminAccess } from "@/lib/admin"
import { createClient } from "@/lib/supabase/server"
import AdminFeedbackTable from "@/components/admin-feedback-table"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Zap } from "lucide-react"
import Link from "next/link"

export default async function AdminFeedbackPage() {
  const { isAdmin } = await checkAdminAccess()

  if (!isAdmin) {
    redirect("/")
  }

  const supabase = createClient()

  // Fetch all feedback with file and user information
  const { data: feedback } = await supabase
    .from("feedback")
    .select(`
      *,
      files!inner(title),
      user_profiles!inner(user_id)
    `)
    .order("created_at", { ascending: false })

  // Transform data to include file titles and user emails
  const transformedFeedback =
    feedback?.map((f) => ({
      ...f,
      file_title: f.files?.title,
      user_email: f.user_profiles?.user_id, // This would need to be joined with auth.users in a real app
    })) || []

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Zap className="h-8 w-8 text-primary neon-glow" />
              <h1 className="text-2xl font-bold text-foreground neon-text">FEEDBACK MODERATION</h1>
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
          <h2 className="text-3xl font-bold text-foreground mb-2 neon-text">REVIEW MODERATION</h2>
          <p className="text-muted-foreground">Approve or reject user feedback and reviews</p>
        </div>

        <AdminFeedbackTable feedback={transformedFeedback} />
      </main>
    </div>
  )
}
