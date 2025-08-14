"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, Filter, Grid, List } from "lucide-react"
import FileCard from "./file-card"

interface File {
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

interface FileGridProps {
  initialFiles: File[]
}

export default function FileGrid({ initialFiles }: FileGridProps) {
  const [files, setFiles] = useState<File[]>(initialFiles)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("newest")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  useEffect(() => {
    let filteredFiles = [...initialFiles]

    // Filter by search term
    if (searchTerm) {
      filteredFiles = filteredFiles.filter(
        (file) =>
          file.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          file.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filteredFiles = filteredFiles.filter((file) => file.category === selectedCategory)
    }

    // Sort files
    switch (sortBy) {
      case "newest":
        filteredFiles.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        break
      case "oldest":
        filteredFiles.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
        break
      case "price-low":
        filteredFiles.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filteredFiles.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filteredFiles.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
    }

    setFiles(filteredFiles)
  }, [initialFiles, searchTerm, selectedCategory, sortBy])

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="bg-card/50 backdrop-blur-sm p-4 rounded-xl neon-border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input border-border text-foreground neon-border"
            />
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48 bg-input border-border text-foreground neon-border">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="graphics">Graphics & Design</SelectItem>
              <SelectItem value="software">Software & Tools</SelectItem>
              <SelectItem value="templates">Templates</SelectItem>
              <SelectItem value="audio">Audio & Music</SelectItem>
              <SelectItem value="video">Video & Animation</SelectItem>
              <SelectItem value="documents">Documents & eBooks</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-48 bg-input border-border text-foreground neon-border">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex space-x-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
              className="neon-border bg-transparent"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
              className="neon-border bg-transparent"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="text-muted-foreground">
          {files.length} file{files.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* File Grid */}
      {files.length > 0 ? (
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
          {files.map((file) => (
            <FileCard key={file.id} file={file} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No files found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}
