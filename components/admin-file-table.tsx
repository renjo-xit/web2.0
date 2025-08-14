"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye, Edit, Trash2, CheckCircle, XCircle } from "lucide-react"
import Image from "next/image"

interface File {
  id: string
  title: string
  description: string
  price: number
  image_url?: string
  category?: string
  is_active: boolean
  created_at: string
  created_by: string
}

interface AdminFileTableProps {
  files: File[]
}

export default function AdminFileTable({ files }: AdminFileTableProps) {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])

  const handleToggleFile = (fileId: string) => {
    setSelectedFiles((prev) => (prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]))
  }

  const handleBulkAction = (action: "activate" | "deactivate" | "delete") => {
    // TODO: Implement bulk actions
    console.log(`Bulk ${action} for files:`, selectedFiles)
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm neon-border">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="neon-text">File Management</CardTitle>
          {selectedFiles.length > 0 && (
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction("activate")}
                className="neon-border bg-transparent"
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                Activate ({selectedFiles.length})
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction("deactivate")}
                className="neon-border bg-transparent"
              >
                <XCircle className="h-4 w-4 mr-1" />
                Deactivate ({selectedFiles.length})
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleBulkAction("delete")}>
                <Trash2 className="h-4 w-4 mr-1" />
                Delete ({selectedFiles.length})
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
                        setSelectedFiles(files.map((f) => f.id))
                      } else {
                        setSelectedFiles([])
                      }
                    }}
                    className="rounded border-border"
                  />
                </TableHead>
                <TableHead>File</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {files.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>
                    <input
                      type="checkbox"
                      checked={selectedFiles.includes(file.id)}
                      onChange={() => handleToggleFile(file.id)}
                      className="rounded border-border"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="w-12 h-12 relative rounded-lg overflow-hidden neon-border">
                      {file.image_url ? (
                        <Image
                          src={file.image_url || "/placeholder.svg"}
                          alt={file.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Eye className="h-4 w-4 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{file.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">{file.description}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    {file.category && (
                      <Badge variant="outline" className="neon-border">
                        {file.category}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="font-bold text-primary">${file.price}</span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={file.is_active ? "default" : "secondary"}
                      className={file.is_active ? "bg-accent text-accent-foreground" : ""}
                    >
                      {file.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {new Date(file.created_at).toLocaleDateString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="neon-border bg-transparent">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="neon-border bg-transparent">
                        <Edit className="h-4 w-4" />
                      </Button>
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
