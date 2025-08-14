"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Download, MessageCircle, Eye } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface FileCardProps {
  file: {
    id: string
    title: string
    description: string
    price: number
    image_url?: string
    category?: string
    whatsapp_contact?: string
    created_at: string
    rating?: number
    download_count?: number
  }
}

export default function FileCard({ file }: FileCardProps) {
  const handleWhatsAppContact = () => {
    if (file.whatsapp_contact) {
      const message = encodeURIComponent(`Hi! I'm interested in purchasing "${file.title}" for $${file.price}`)
      window.open(`https://wa.me/${file.whatsapp_contact}?text=${message}`, "_blank")
    }
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm neon-border hover:bg-card/70 transition-all duration-300 group">
      <CardContent className="p-0">
        <div className="relative aspect-video overflow-hidden rounded-t-lg">
          {file.image_url ? (
            <Image
              src={file.image_url || "/placeholder.svg"}
              alt={file.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <Download className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-primary/90 text-primary-foreground neon-glow">
              ${file.price}
            </Badge>
          </div>
          {file.category && (
            <div className="absolute top-2 left-2">
              <Badge variant="outline" className="bg-background/80 neon-border">
                {file.category}
              </Badge>
            </div>
          )}
        </div>

        <div className="p-4 space-y-3">
          <h3 className="font-bold text-lg text-foreground line-clamp-2 neon-text">{file.title}</h3>
          <p className="text-muted-foreground text-sm line-clamp-3">{file.description}</p>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              {file.rating && (
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span>{file.rating.toFixed(1)}</span>
                </div>
              )}
              {file.download_count && (
                <div className="flex items-center space-x-1">
                  <Download className="h-4 w-4" />
                  <span>{file.download_count}</span>
                </div>
              )}
            </div>
            <span>{new Date(file.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 space-y-2">
        <div className="flex space-x-2 w-full">
          <Link href={`/files/${file.id}`} className="flex-1">
            <Button variant="outline" className="w-full neon-border bg-transparent">
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </Button>
          </Link>
          {file.whatsapp_contact && (
            <Button
              onClick={handleWhatsAppContact}
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground neon-glow"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Contact
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}
