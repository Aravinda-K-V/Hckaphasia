"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, ThumbsUp, MessageSquare, Filter } from "lucide-react"

interface Review {
  id: string
  patientName: string
  doctorName: string
  rating: number
  date: string
  comment: string
  verified: boolean
  helpful: number
  category: "consultation" | "prescription" | "ai-diagnosis" | "overall"
}

const mockReviews: Review[] = [
  {
    id: "1",
    patientName: "Sarah M.",
    doctorName: "Dr. Johnson",
    rating: 5,
    date: "2024-01-15",
    comment:
      "Excellent experience with the AI symptom checker. It accurately identified my condition and Dr. Johnson confirmed the diagnosis. The prescription generator was also very helpful.",
    verified: true,
    helpful: 12,
    category: "ai-diagnosis",
  },
  {
    id: "2",
    patientName: "Michael C.",
    doctorName: "Dr. Smith",
    rating: 4,
    date: "2024-01-14",
    comment:
      "Great telemedicine platform. The video consultation was smooth and the doctor was very professional. Only minor issue was the initial connection delay.",
    verified: true,
    helpful: 8,
    category: "consultation",
  },
  {
    id: "3",
    patientName: "Emma D.",
    doctorName: "Dr. Wilson",
    rating: 5,
    date: "2024-01-13",
    comment:
      "The AI prescription generator saved me so much time. Dr. Wilson reviewed and approved it quickly. Very impressed with the technology and care quality.",
    verified: true,
    helpful: 15,
    category: "prescription",
  },
  {
    id: "4",
    patientName: "Robert B.",
    doctorName: "Platform Overall",
    rating: 4,
    date: "2024-01-12",
    comment:
      "MediCore has revolutionized my healthcare experience. The dark theme is easy on the eyes and the AI features are incredibly accurate. Highly recommend!",
    verified: true,
    helpful: 20,
    category: "overall",
  },
]

export default function ReviewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showWriteReview, setShowWriteReview] = useState(false)
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: "",
    category: "overall" as const,
  })

  const filteredReviews = mockReviews.filter((review) => {
    return selectedCategory === "all" || review.category === selectedCategory
  })

  const averageRating = mockReviews.reduce((sum, review) => sum + review.rating, 0) / mockReviews.length

  const renderStars = (rating: number, size = "w-4 h-4") => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`${size} ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
    ))
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "consultation":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "prescription":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "ai-diagnosis":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      case "overall":
        return "bg-secondary/20 text-secondary border-secondary/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Patient Reviews</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See what our patients say about their experience with MediCore's AI-powered healthcare platform.
          </p>
        </div>

        {/* Overall Rating */}
        <Card className="bg-card/50 backdrop-blur-sm border-border mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-foreground mb-1">{averageRating.toFixed(1)}</div>
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    {renderStars(Math.round(averageRating), "w-5 h-5")}
                  </div>
                  <p className="text-sm text-muted-foreground">{mockReviews.length} reviews</p>
                </div>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const count = mockReviews.filter((r) => r.rating === stars).length
                    const percentage = (count / mockReviews.length) * 100
                    return (
                      <div key={stars} className="flex items-center space-x-2 text-sm">
                        <span className="w-8 text-muted-foreground">{stars}★</span>
                        <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400 transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="w-8 text-muted-foreground text-xs">{count}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
              <Button onClick={() => setShowWriteReview(true)} className="glow-effect">
                Write a Review
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="bg-card/50 backdrop-blur-sm border-border mb-6">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 bg-input border-border">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reviews</SelectItem>
                  <SelectItem value="consultation">Consultations</SelectItem>
                  <SelectItem value="prescription">Prescriptions</SelectItem>
                  <SelectItem value="ai-diagnosis">AI Diagnosis</SelectItem>
                  <SelectItem value="overall">Overall Experience</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Reviews List */}
        <div className="space-y-6">
          {filteredReviews.map((review) => (
            <Card key={review.id} className="bg-card/50 backdrop-blur-sm border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-primary/20 text-primary">
                        {review.patientName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-foreground">{review.patientName}</h3>
                        {review.verified && (
                          <Badge variant="outline" className="text-green-400 border-green-400/30">
                            Verified
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Consulted with {review.doctorName} • {review.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">{renderStars(review.rating)}</div>
                    <Badge className={getCategoryColor(review.category)}>
                      {review.category.replace("-", " ").toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{review.comment}</p>
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    <ThumbsUp className="w-4 h-4 mr-2" />
                    Helpful ({review.helpful})
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Reply
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Write Review Modal */}
        {showWriteReview && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md bg-card border-border">
              <CardHeader>
                <CardTitle>Write a Review</CardTitle>
                <CardDescription>Share your experience with MediCore</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Rating</Label>
                  <div className="flex items-center space-x-1 mt-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => setNewReview((prev) => ({ ...prev, rating: i + 1 }))}
                        className="p-1"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            i < newReview.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Category</Label>
                  <Select
                    value={newReview.category}
                    onValueChange={(value: any) => setNewReview((prev) => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="bg-input border-border mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="prescription">Prescription</SelectItem>
                      <SelectItem value="ai-diagnosis">AI Diagnosis</SelectItem>
                      <SelectItem value="overall">Overall Experience</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Your Review</Label>
                  <Textarea
                    placeholder="Share your experience..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
                    className="bg-input border-border focus:ring-ring mt-2"
                  />
                </div>

                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setShowWriteReview(false)} className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                  <Button onClick={() => setShowWriteReview(false)} className="flex-1 glow-effect">
                    Submit Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
