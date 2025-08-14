import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import FileUploadForm from "@/components/file-upload-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Zap } from "lucide-react"
import Link from "next/link"

export default async function UploadPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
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
            <Link href="/files">
              <Button variant="outline" className="neon-border bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Files
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2 neon-text">UPLOAD NEW FILE</h2>
          <p className="text-muted-foreground">Add your digital file to the marketplace</p>
        </div>

        <FileUploadForm />
      </main>
    </div>
  )
}
