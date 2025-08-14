"use client"

import { useState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Loader2, Send } from "lucide-react"
import StarRating from "./star-rating"
import { submitFeedback } from "@/lib/actions"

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
          SUBMITTING...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          SUBMIT REVIEW
        </>
      )}
    </Button>
  )
}

interface FeedbackFormProps {
  fileId: string
  onSuccess?: () => void
}

export default function FeedbackForm({ fileId, onSuccess }: FeedbackFormProps) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")

  const handleSubmit = async (formData: FormData) => {
    formData.append("file_id", fileId)
    formData.append("rating", rating.toString())
    formData.append("comment", comment)

    const result = await submitFeedback(null, formData)

    if (result?.success) {
      setRating(0)
      setComment("")
      onSuccess?.()
    }
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm neon-border">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 neon-text">
          <Send className="h-5 w-5" />
          <span>Leave a Review</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label className="text-sm font-bold text-foreground uppercase tracking-wider">Rating</Label>
            <div className="flex items-center space-x-3">
              <StarRating rating={rating} onRatingChange={setRating} size="lg" />
              <span className="text-muted-foreground">
                {rating > 0 ? `${rating} star${rating !== 1 ? "s" : ""}` : "Select a rating"}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="comment" className="text-sm font-bold text-foreground uppercase tracking-wider">
              Comment (Optional)
            </Label>
            <Textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your thoughts about this file..."
              rows={4}
              className="bg-input border-border text-foreground neon-border resize-none"
            />
          </div>

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  )
}
