"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Play, Search, User, Brain, BookOpen, Star, Download, Share2, Bookmark } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

interface HealthVideo {
  id: string
  title: string
  description: string
  duration: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  personalizedScore: number
  thumbnail: string
  tags: string[]
  views: number
  rating: number
}

export default function HealthEducationPage() {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [personalizedVideos, setPersonalizedVideos] = useState<HealthVideo[]>([])
  const [userProfile, setUserProfile] = useState({
    age: 35,
    conditions: ["Hypertension", "Diabetes"],
    interests: ["Nutrition", "Exercise", "Mental Health"],
    learningStyle: "Visual",
  })

  // Mock personalized videos data
  const mockVideos: HealthVideo[] = [
    {
      id: "1",
      title: "Managing Hypertension Through Diet",
      description: "Learn evidence-based dietary approaches to control blood pressure naturally.",
      duration: "12:45",
      category: "Nutrition",
      difficulty: "Beginner",
      personalizedScore: 95,
      thumbnail: "/placeholder-wfdpi.png",
      tags: ["Hypertension", "Diet", "Heart Health"],
      views: 15420,
      rating: 4.8,
    },
    {
      id: "2",
      title: "Diabetes-Friendly Exercise Routines",
      description: "Safe and effective workout plans specifically designed for diabetic patients.",
      duration: "18:30",
      category: "Exercise",
      difficulty: "Intermediate",
      personalizedScore: 92,
      thumbnail: "/placeholder-8ylb5.png",
      tags: ["Diabetes", "Exercise", "Fitness"],
      views: 12350,
      rating: 4.9,
    },
    {
      id: "3",
      title: "Stress Management for Heart Health",
      description: "Discover mindfulness techniques to reduce stress and protect your cardiovascular system.",
      duration: "15:20",
      category: "Mental Health",
      difficulty: "Beginner",
      personalizedScore: 88,
      thumbnail: "/placeholder-na67l.png",
      tags: ["Stress", "Heart Health", "Mindfulness"],
      views: 9870,
      rating: 4.7,
    },
    {
      id: "4",
      title: "Understanding Your Medications",
      description: "A comprehensive guide to managing multiple medications safely and effectively.",
      duration: "22:15",
      category: "Medication",
      difficulty: "Advanced",
      personalizedScore: 85,
      thumbnail: "/placeholder-8lts2.png",
      tags: ["Medication", "Safety", "Management"],
      views: 8540,
      rating: 4.6,
    },
  ]

  const generatePersonalizedContent = async () => {
    setIsGenerating(true)
    setGenerationProgress(0)

    // Simulate AI generation process
    const steps = [
      "Analyzing your health profile...",
      "Identifying relevant topics...",
      "Generating personalized content...",
      "Optimizing for your learning style...",
      "Finalizing recommendations...",
    ]

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setGenerationProgress((i + 1) * 20)
    }

    setPersonalizedVideos(mockVideos)
    setIsGenerating(false)
  }

  useEffect(() => {
    // Auto-generate on page load
    generatePersonalizedContent()
  }, [])

  const filteredVideos = personalizedVideos.filter((video) => {
    const matchesSearch =
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || video.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "all" || video.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const categories = ["Nutrition", "Exercise", "Mental Health", "Medication", "Prevention"]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">{t("healthEducation")}</h1>
          <p className="text-muted-foreground">{t("healthEducationDesc")}</p>
        </div>

        {/* User Profile Card */}
        <Card className="bg-card/50 backdrop-blur-sm border-border mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5 text-primary" />
              <span>{t("yourHealthProfile")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label className="text-sm text-muted-foreground">{t("age")}</Label>
                <p className="font-medium">{userProfile.age} years</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">{t("conditions")}</Label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {userProfile.conditions.map((condition) => (
                    <Badge key={condition} variant="secondary" className="text-xs">
                      {condition}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">{t("interests")}</Label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {userProfile.interests.map((interest) => (
                    <Badge key={interest} variant="outline" className="text-xs">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">{t("learningStyle")}</Label>
                <p className="font-medium">{userProfile.learningStyle}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Generation Status */}
        {isGenerating && (
          <Card className="bg-card/50 backdrop-blur-sm border-border mb-8">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <Brain className="w-8 h-8 text-primary animate-pulse" />
                <div className="flex-1">
                  <p className="font-medium mb-2">{t("generatingPersonalizedContent")}</p>
                  <Progress value={generationProgress} className="w-full" />
                  <p className="text-sm text-muted-foreground mt-1">{generationProgress}% complete</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder={t("searchVideos")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder={t("selectCategory")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("allCategories")}</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder={t("selectDifficulty")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("allLevels")}</SelectItem>
              <SelectItem value="Beginner">{t("beginner")}</SelectItem>
              <SelectItem value="Intermediate">{t("intermediate")}</SelectItem>
              <SelectItem value="Advanced">{t("advanced")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Personalized Recommendations */}
        {!isGenerating && personalizedVideos.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-foreground">{t("personalizedForYou")}</h2>
              <Button onClick={generatePersonalizedContent} variant="outline">
                <Brain className="w-4 h-4 mr-2" />
                {t("regenerateContent")}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVideos.map((video) => (
                <Card
                  key={video.id}
                  className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect group"
                >
                  <div className="relative">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={video.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-lg flex items-center justify-center">
                      <Button size="lg" className="bg-primary/90 hover:bg-primary">
                        <Play className="w-6 h-6 mr-2" />
                        {t("watchNow")}
                      </Button>
                    </div>
                    <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
                      {video.personalizedScore}% {t("match")}
                    </Badge>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                      {video.duration}
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {video.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {video.difficulty}
                      </Badge>
                    </div>

                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{video.title}</h3>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{video.description}</p>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {video.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Separator className="my-3" />

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{video.rating}</span>
                      </div>
                      <span>{video.views.toLocaleString()} views</span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <Button size="sm" variant="ghost">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Learning Progress */}
        <Card className="bg-card/50 backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <span>{t("learningProgress")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">12</div>
                <p className="text-sm text-muted-foreground">{t("videosWatched")}</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">4.2h</div>
                <p className="text-sm text-muted-foreground">{t("totalWatchTime")}</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">85%</div>
                <p className="text-sm text-muted-foreground">{t("completionRate")}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
