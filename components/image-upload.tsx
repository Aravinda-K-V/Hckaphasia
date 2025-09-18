"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { X, Upload } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
  onImagesChange: (images: File[]) => void
  maxImages?: number
  className?: string
}

export function ImageUpload({ onImagesChange, maxImages = 5, className }: ImageUploadProps) {
  const [images, setImages] = useState<File[]>([])

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const newImages = [...images, ...acceptedFiles].slice(0, maxImages)
      setImages(newImages)
      onImagesChange(newImages)
    },
    [images, maxImages, onImagesChange],
  )

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    setImages(newImages)
    onImagesChange(newImages)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp"],
    },
    maxFiles: maxImages - images.length,
    disabled: images.length >= maxImages,
  })

  return (
    <div className={cn("space-y-4", className)}>
      {images.length < maxImages && (
        <Card
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed border-border bg-card/50 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:border-primary/50 hover:bg-accent/20",
            isDragActive && "border-primary bg-primary/10",
            "hover-scale",
          )}
        >
          <CardContent className="flex flex-col items-center justify-center py-8">
            <input {...getInputProps()} />
            <Upload className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground text-center">
              {isDragActive ? (
                "Drop the images here..."
              ) : (
                <>
                  Drag & drop images here, or <span className="text-primary font-medium">click to browse</span>
                </>
              )}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              PNG, JPG, GIF up to 10MB ({maxImages - images.length} remaining)
            </p>
          </CardContent>
        </Card>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <Card key={index} className="relative group bg-card/50 backdrop-blur-sm border-border overflow-hidden">
              <CardContent className="p-2">
                <div className="aspect-square relative rounded-md overflow-hidden bg-accent/20">
                  <img
                    src={URL.createObjectURL(image) || "/placeholder.svg"}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <Button size="sm" variant="destructive" onClick={() => removeImage(index)} className="h-8 w-8 p-0">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2 truncate">{image.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
