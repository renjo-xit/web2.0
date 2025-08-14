"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Globe } from "lucide-react"

interface EmailTemplatePreviewProps {
  subject: string
  content: string
  recipientEmail?: string
}

export default function EmailTemplatePreview({
  subject,
  content,
  recipientEmail = "user@example.com",
}: EmailTemplatePreviewProps) {
  const processedContent = content
    .replace(/\{user_email\}/g, recipientEmail)
    .replace(/\{site_name\}/g, "Cyber Vault")
    .replace(/\{unsubscribe_link\}/g, "#unsubscribe")

  return (
    <Card className="bg-card/50 backdrop-blur-sm neon-border">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Mail className="h-5 w-5" />
            <span>Email Preview</span>
          </div>
          <Badge variant="outline" className="neon-border">
            <Globe className="h-3 w-3 mr-1" />
            Preview Mode
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-background border border-border rounded-lg p-6 space-y-4">
          {/* Email Header */}
          <div className="border-b border-border pb-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>From: noreply@cybervault.com</span>
              <span>To: {recipientEmail}</span>
            </div>
            <h2 className="text-xl font-bold text-foreground">{subject || "Email Subject"}</h2>
          </div>

          {/* Email Body */}
          <div className="prose prose-sm max-w-none">
            {processedContent ? (
              <div
                className="text-foreground leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: processedContent.replace(/\n/g, "<br>"),
                }}
              />
            ) : (
              <p className="text-muted-foreground italic">Email content will appear here...</p>
            )}
          </div>

          {/* Email Footer */}
          <div className="border-t border-border pt-4 text-xs text-muted-foreground">
            <p>This email was sent by Cyber Vault</p>
            <p>
              <a href="#unsubscribe" className="text-primary hover:underline">
                Unsubscribe from these emails
              </a>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
