import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import FileGrid from "@/components/file-grid"
import { Button } from "@/components/ui/button"
import { Plus, Zap } from "lucide-react"
import Link from "next/link"

export default async function FilesPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch files from database
  const { data: files, error } = await supabase
    .from("files")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching files:", error)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-3">
              <Zap className="h-8 w-8 text-primary neon-glow" />
              <h1 className="text-2xl font-bold text-foreground neon-text">CYBER VAULT</h1>
            </Link>
            <Link href="/files/upload">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow">
                <Plus className="h-4 w-4 mr-2" />
                Upload File
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2 neon-text">FILE MARKETPLACE</h2>
          <p className="text-muted-foreground">Discover and purchase premium digital files</p>
        </div>

        <FileGrid initialFiles={files || []} />
      </main>
    </div>
  )
}
