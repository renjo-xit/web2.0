"use client"

import { useState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Loader2, Send, Eye, Users } from "lucide-react"
import { createEmailCampaign } from "@/lib/actions"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      disabled={pending}
      className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          CREATING CAMPAIGN...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          CREATE & SEND CAMPAIGN
        </>
      )}
    </Button>
  )
}

interface EmailCampaignFormProps {
  userStats: {
    totalUsers: number
    notificationUsers: number
  }
}

export default function EmailCampaignForm({ userStats }: EmailCampaignFormProps) {
  const [recipientType, setRecipientType] = useState<"all" | "notifications">("notifications")
  const [subject, setSubject] = useState("")
  const [content, setContent] = useState("")
  const [previewMode, setPreviewMode] = useState(false)

  const recipientCount = recipientType === "all" ? userStats.totalUsers : userStats.notificationUsers

  const handleSubmit = async (formData: FormData) => {
    formData.append("recipient_type", recipientType)
    formData.append("subject", subject)
    formData.append("content", content)

    const result = await createEmailCampaign(null, formData)

    if (result?.success) {
      setSubject("")
      setContent("")
      setRecipientType("notifications")
    }
  }

  return (
    <div className="space-y-6">
      {/* Campaign Settings */}
      <Card className="bg-card/50 backdrop-blur-sm neon-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 neon-text">
            <Send className="h-5 w-5" />
            <span>Email Campaign Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <form action={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-sm font-bold text-foreground uppercase tracking-wider">
                    Campaign Title
                  </Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="Enter campaign title"
                    required
                    className="bg-input border-border text-foreground neon-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm font-bold text-foreground uppercase tracking-wider">
                    Email Subject
                  </Label>
                  <Input
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Enter email subject"
                    required
                    className="bg-input border-border text-foreground neon-border"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-bold text-foreground uppercase tracking-wider">Recipients</Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="all-users"
                        checked={recipientType === "all"}
                        onCheckedChange={(checked) => {
                          if (checked) setRecipientType("all")
                        }}
                      />
                      <Label htmlFor="all-users" className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>All Users</span>
                        <Badge variant="outline" className="neon-border">
                          {userStats.totalUsers}
                        </Badge>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="notification-users"
                        checked={recipientType === "notifications"}
                        onCheckedChange={(checked) => {
                          if (checked) setRecipientType("notifications")
                        }}
                      />
                      <Label htmlFor="notification-users" className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>Users with Notifications Enabled</span>
                        <Badge variant="outline" className="neon-border">
                          {userStats.notificationUsers}
                        </Badge>
                      </Label>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Selected: <span className="font-bold text-primary">{recipientCount}</span> recipients
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="content" className="text-sm font-bold text-foreground uppercase tracking-wider">
                      Email Content
                    </Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setPreviewMode(!previewMode)}
                      className="neon-border bg-transparent"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      {previewMode ? "Edit" : "Preview"}
                    </Button>
                  </div>

                  {previewMode ? (
                    <div className="bg-input border border-border rounded-lg p-4 min-h-48 neon-border">
                      <div className="bg-background p-4 rounded border">
                        <h3 className="font-bold text-lg mb-2">{subject || "Email Subject"}</h3>
                        <div className="prose prose-sm max-w-none">
                          {content ? (
                            <div dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, "<br>") }} />
                          ) : (
                            <p className="text-muted-foreground italic">Email content will appear here...</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Textarea
                      id="content"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Enter your email content here..."
                      rows={8}
                      required
                      className="bg-input border-border text-foreground neon-border resize-none"
                    />
                  )}
                </div>

                <div className="text-xs text-muted-foreground">
                  <p>Available variables:</p>
                  <p>• {"{user_email}"} - Recipient's email address</p>
                  <p>• {"{site_name}"} - Cyber Vault</p>
                  <p>• {"{unsubscribe_link}"} - Unsubscribe link</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-border">
              <div className="text-sm text-muted-foreground">
                Ready to send to <span className="font-bold text-primary">{recipientCount}</span> recipients
              </div>
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
