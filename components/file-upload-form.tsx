"use client"

import type React from "react"

import { useState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Upload, Loader2, Plus } from "lucide-react"
import { uploadFile } from "@/lib/actions"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground neon-glow"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          UPLOADING FILE...
        </>
      ) : (
        <>
          <Plus className="mr-2 h-4 w-4" />
          ADD FILE TO VAULT
        </>
      )}
    </Button>
  )
}

export default function FileUploadForm() {
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm neon-border">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 neon-text">
          <Upload className="h-6 w-6" />
          <span>Upload New File</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form action={uploadFile} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-bold text-foreground uppercase tracking-wider">
                  File Title
                </Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Enter file title"
                  required
                  className="bg-input border-border text-foreground neon-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price" className="text-sm font-bold text-foreground uppercase tracking-wider">
                  Price ($)
                </Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  required
                  className="bg-input border-border text-foreground neon-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-sm font-bold text-foreground uppercase tracking-wider">
                  Category
                </Label>
                <Select name="category">
                  <SelectTrigger className="bg-input border-border text-foreground neon-border">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="graphics">Graphics & Design</SelectItem>
                    <SelectItem value="software">Software & Tools</SelectItem>
                    <SelectItem value="templates">Templates</SelectItem>
                    <SelectItem value="audio">Audio & Music</SelectItem>
                    <SelectItem value="video">Video & Animation</SelectItem>
                    <SelectItem value="documents">Documents & eBooks</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="text-sm font-bold text-foreground uppercase tracking-wider">
                  WhatsApp Contact
                </Label>
                <Input
                  id="whatsapp"
                  name="whatsapp_contact"
                  placeholder="+1234567890"
                  className="bg-input border-border text-foreground neon-border"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-bold text-foreground uppercase tracking-wider">
                  Description
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe your file..."
                  rows={4}
                  required
                  className="bg-input border-border text-foreground neon-border resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image" className="text-sm font-bold text-foreground uppercase tracking-wider">
                  Preview Image
                </Label>
                <Input
                  id="image"
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="bg-input border-border text-foreground neon-border"
                />
                {imagePreview && (
                  <div className="mt-2">
                    <img
                      src={imagePreview || "/placeholder.svg"}
                      alt="Preview"
                      className="w-full h-32 object-cover rounded-lg neon-border"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="file" className="text-sm font-bold text-foreground uppercase tracking-wider">
                  File to Sell
                </Label>
                <Input
                  id="file"
                  name="file"
                  type="file"
                  required
                  className="bg-input border-border text-foreground neon-border"
                />
              </div>
            </div>
          </div>

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  )
}
