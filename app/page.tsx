import { createClient, isSupabaseConfigured } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogOut, Zap, FileText, Star, Mail, Plus, Shield } from "lucide-react"
import { signOut } from "@/lib/actions"
import Link from "next/link"

export default async function Home() {
  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-2xl font-bold mb-4 text-foreground">Connect Supabase to get started</h1>
      </div>
    )
  }

  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Check if user is admin
  const { data: profile } = await supabase.from("user_profiles").select("is_admin").eq("user_id", user.id).single()

  const isAdmin = profile?.is_admin || false

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Zap className="h-8 w-8 text-primary neon-glow" />
              <h1 className="text-2xl font-bold text-foreground neon-text">CYBER VAULT</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/files">
                <Button variant="outline" className="neon-border bg-transparent">
                  Browse Files
                </Button>
              </Link>
              {isAdmin && (
                <Link href="/admin">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow">
                    <Shield className="h-4 w-4 mr-2" />
                    Admin
                  </Button>
                </Link>
              )}
              <span className="text-muted-foreground">Welcome, {user.email}</span>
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 neon-text">PREMIUM FILE MARKETPLACE</h2>
          <p className="text-xl text-muted-foreground">Discover, purchase, and download high-quality digital files</p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl neon-border">
            <FileText className="h-12 w-12 text-primary mb-4 neon-glow" />
            <h3 className="text-xl font-bold text-foreground mb-2">Premium Files</h3>
            <p className="text-muted-foreground">Access high-quality digital files with instant download</p>
          </div>
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl neon-border">
            <Star className="h-12 w-12 text-accent mb-4 neon-glow" />
            <h3 className="text-xl font-bold text-foreground mb-2">User Reviews</h3>
            <p className="text-muted-foreground">Rate and review files to help other users</p>
          </div>
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-xl neon-border">
            <Mail className="h-12 w-12 text-primary mb-4 neon-glow" />
            <h3 className="text-xl font-bold text-foreground mb-2">Email Updates</h3>
            <p className="text-muted-foreground">Get notified about new files and special offers</p>
          </div>
        </div>

        <div className="text-center">
          <Link href="/files">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow mr-4">
              <FileText className="h-5 w-5 mr-2" />
              Browse Files
            </Button>
          </Link>
          <Link href="/files/upload">
            <Button size="lg" variant="outline" className="neon-border bg-transparent">
              <Plus className="h-5 w-5 mr-2" />
              Upload File
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
