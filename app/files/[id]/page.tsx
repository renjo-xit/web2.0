"use client"

import { createClient } from "@/lib/supabase/server"
import { redirect, notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Download, MessageCircle, Calendar, User, Zap } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import FeedbackForm from "@/components/feedback-form"
import FeedbackList from "@/components/feedback-list"

export default async function FileDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch file details
  const { data: file, error } = await supabase
    .from("files")
    .select("*")
    .eq("id", params.id)
    .eq("is_active", true)
    .single()

  if (error || !file) {
    notFound()
  }

  // Fetch approved feedback
  const { data: feedback } = await supabase
    .from("feedback")
    .select(`
      *,
      user_profiles!inner(user_id)
    `)
    .eq("file_id", params.id)
    .eq("is_approved", true)
    .order("created_at", { ascending: false })

  // Check if user already left feedback
  const { data: userFeedback } = await supabase
    .from("feedback")
    .select("id")
    .eq("file_id", params.id)
    .eq("user_id", user.id)
    .single()

  // Calculate average rating
  const averageRating =
    feedback && feedback.length > 0 ? feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length : 0

  const handleWhatsAppContact = () => {
    if (file.whatsapp_contact) {
      const message = encodeURIComponent(`Hi! I'm interested in purchasing "${file.title}" for $${file.price}`)
      window.open(`https://wa.me/${file.whatsapp_contact}?text=${message}`, "_blank")
    }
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* File Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card/50 backdrop-blur-sm neon-border">
              <CardContent className="p-0">
                <div className="relative aspect-video overflow-hidden rounded-t-lg">
                  {file.image_url ? (
                    <Image src={file.image_url || "/placeholder.svg"} alt={file.title} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <Download className="h-24 w-24 text-muted-foreground" />
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary/90 text-primary-foreground text-lg px-3 py-1 neon-glow">
                      ${file.price}
                    </Badge>
                  </div>
                  {file.category && (
                    <div className="absolute top-4 left-4">
                      <Badge variant="outline" className="bg-background/80 neon-border">
                        {file.category}
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-4">
                  <h1 className="text-3xl font-bold text-foreground neon-text">{file.title}</h1>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Published {new Date(file.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>Seller ID: {file.created_by.slice(0, 8)}...</span>
                    </div>
                  </div>

                  <p className="text-foreground leading-relaxed text-lg">{file.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Feedback Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground neon-text">Reviews & Ratings</h2>

              <FeedbackList
                feedback={feedback || []}
                averageRating={averageRating}
                totalCount={feedback?.length || 0}
              />

              {!userFeedback && <FeedbackForm fileId={file.id} />}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="bg-card/50 backdrop-blur-sm neon-border sticky top-8">
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary neon-text mb-2">${file.price}</div>
                  <p className="text-muted-foreground">One-time purchase</p>
                </div>

                {file.whatsapp_contact && (
                  <Button
                    onClick={handleWhatsAppContact}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground neon-glow"
                    size="lg"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Contact Seller
                  </Button>
                )}

                <div className="pt-4 border-t border-border">
                  <h3 className="font-semibold text-foreground mb-3">File Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category:</span>
                      <span className="text-foreground">{file.category || "Uncategorized"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">File ID:</span>
                      <span className="text-foreground font-mono">{file.id.slice(0, 8)}...</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Published:</span>
                      <span className="text-foreground">{new Date(file.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
