"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye, Mail, Calendar, Users, BarChart3 } from "lucide-react"

interface EmailCampaign {
  id: string
  title: string
  subject: string
  sent_count: number
  sent_at?: string
  created_at: string
}

interface EmailCampaignListProps {
  campaigns: EmailCampaign[]
}

export default function EmailCampaignList({ campaigns }: EmailCampaignListProps) {
  if (campaigns.length === 0) {
    return (
      <Card className="bg-card/50 backdrop-blur-sm neon-border">
        <CardContent className="p-8 text-center">
          <div className="text-muted-foreground">
            <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No campaigns yet</h3>
            <p>Create your first email campaign to get started!</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm neon-border">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 neon-text">
          <Mail className="h-5 w-5" />
          <span>Email Campaigns</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Recipients</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{campaign.title}</p>
                      <p className="text-sm text-muted-foreground">ID: {campaign.id.slice(0, 8)}...</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-foreground max-w-48 truncate">{campaign.subject}</p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{campaign.sent_count}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={campaign.sent_at ? "default" : "secondary"}
                      className={campaign.sent_at ? "bg-accent text-accent-foreground" : ""}
                    >
                      {campaign.sent_at ? "Sent" : "Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(campaign.created_at).toLocaleDateString()}</span>
                      </div>
                      {campaign.sent_at && (
                        <div className="text-xs mt-1">Sent: {new Date(campaign.sent_at).toLocaleDateString()}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="neon-border bg-transparent">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="neon-border bg-transparent">
                        <BarChart3 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
