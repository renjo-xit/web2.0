"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, XCircle, Eye, Trash2 } from "lucide-react"
import StarRating from "./star-rating"

interface Feedback {
  id: string
  rating: number
  comment?: string
  is_approved: boolean
  created_at: string
  user_id: string
  file_id: string
  file_title?: string
  user_email?: string
}

interface AdminFeedbackTableProps {
  feedback: Feedback[]
}

export default function AdminFeedbackTable({ feedback }: AdminFeedbackTableProps) {
  const [selectedFeedback, setSelectedFeedback] = useState<string[]>([])

  const handleToggleFeedback = (feedbackId: string) => {
    setSelectedFeedback((prev) =>
      prev.includes(feedbackId) ? prev.filter((id) => id !== feedbackId) : [...prev, feedbackId],
    )
  }

  const handleBulkAction = (action: "approve" | "reject" | "delete") => {
    // TODO: Implement bulk actions
    console.log(`Bulk ${action} for feedback:`, selectedFeedback)
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm neon-border">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="neon-text">Feedback Moderation</CardTitle>
          {selectedFeedback.length > 0 && (
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction("approve")}
                className="neon-border bg-transparent"
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                Approve ({selectedFeedback.length})
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction("reject")}
                className="neon-border bg-transparent"
              >
                <XCircle className="h-4 w-4 mr-1" />
                Reject ({selectedFeedback.length})
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleBulkAction("delete")}>
                <Trash2 className="h-4 w-4 mr-1" />
                Delete ({selectedFeedback.length})
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedFeedback(feedback.map((f) => f.id))
                      } else {
                        setSelectedFeedback([])
                      }
                    }}
                    className="rounded border-border"
                  />
                </TableHead>
                <TableHead>File</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Comment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feedback.map((review) => (
                <TableRow key={review.id}>
                  <TableCell>
                    <input
                      type="checkbox"
                      checked={selectedFeedback.includes(review.id)}
                      onChange={() => handleToggleFeedback(review.id)}
                      className="rounded border-border"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="max-w-32">
                      <p className="font-medium text-foreground truncate">{review.file_title || "Unknown File"}</p>
                      <p className="text-xs text-muted-foreground">ID: {review.file_id.slice(0, 8)}...</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{review.user_email?.split("@")[0] || "Anonymous"}</p>
                      <p className="text-xs text-muted-foreground">{review.user_id.slice(0, 8)}...</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StarRating rating={review.rating} readonly size="sm" />
                  </TableCell>
                  <TableCell>
                    <div className="max-w-48">
                      {review.comment ? (
                        <p className="text-sm text-foreground line-clamp-2">{review.comment}</p>
                      ) : (
                        <span className="text-muted-foreground italic">No comment</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={review.is_approved ? "default" : "secondary"}
                      className={review.is_approved ? "bg-accent text-accent-foreground" : ""}
                    >
                      {review.is_approved ? "Approved" : "Pending"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {new Date(review.created_at).toLocaleDateString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="neon-border bg-transparent">
                        <Eye className="h-4 w-4" />
                      </Button>
                      {!review.is_approved && (
                        <Button size="sm" variant="outline" className="neon-border bg-transparent">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}
                      <Button size="sm" variant="destructive">
                        <Trash2 className="h-4 w-4" />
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
