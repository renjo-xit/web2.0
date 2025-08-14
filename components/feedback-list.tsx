"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Calendar } from "lucide-react"
import StarRating from "./star-rating"

interface Feedback {
  id: string
  rating: number
  comment?: string
  created_at: string
  user_id: string
  user_email?: string
}

interface FeedbackListProps {
  feedback: Feedback[]
  averageRating?: number
  totalCount?: number
}

export default function FeedbackList({ feedback, averageRating, totalCount }: FeedbackListProps) {
  if (feedback.length === 0) {
    return (
      <Card className="bg-card/50 backdrop-blur-sm neon-border">
        <CardContent className="p-8 text-center">
          <div className="text-muted-foreground">
            <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No reviews yet</h3>
            <p>Be the first to review this file!</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      {averageRating && totalCount && (
        <Card className="bg-card/50 backdrop-blur-sm neon-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary neon-text">{averageRating.toFixed(1)}</div>
                  <StarRating rating={averageRating} readonly size="sm" />
                </div>
                <div className="text-muted-foreground">
                  <p className="text-sm">
                    Based on {totalCount} review{totalCount !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="neon-border">
                {totalCount} Review{totalCount !== 1 ? "s" : ""}
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Individual Reviews */}
      <div className="space-y-4">
        {feedback.map((review) => (
          <Card key={review.id} className="bg-card/50 backdrop-blur-sm neon-border">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center neon-border">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {review.user_email?.split("@")[0] || "Anonymous User"}
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(review.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <StarRating rating={review.rating} readonly />
              </div>

              {review.comment && <p className="text-foreground leading-relaxed">{review.comment}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
