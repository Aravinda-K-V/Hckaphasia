"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { useLanguage } from "@/hooks/use-language"
import { ImageUpload } from "@/components/image-upload"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, AlertTriangle, CheckCircle, Clock, ArrowRight } from "lucide-react"

interface SymptomResult {
  condition: string
  probability: number
  severity: "low" | "medium" | "high"
  description: string
  recommendations: string[]
}

export default function SymptomCheckerPage() {
  const [symptoms, setSymptoms] = useState("")
  const [duration, setDuration] = useState("")
  const [severity, setSeverity] = useState("")
  const [age, setAge] = useState("")
  const [images, setImages] = useState<File[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<SymptomResult[]>([])
  const [showResults, setShowResults] = useState(false)
  const { t } = useLanguage()

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    setShowResults(false)

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Mock AI results based on symptoms
    const mockResults: SymptomResult[] = [
      {
        condition: "Common Cold",
        probability: 85,
        severity: "low",
        description: "A viral infection affecting the upper respiratory tract.",
        recommendations: [
          "Get plenty of rest",
          "Stay hydrated",
          "Use over-the-counter pain relievers if needed",
          "Consider seeing a doctor if symptoms worsen",
        ],
      },
      {
        condition: "Seasonal Allergies",
        probability: 65,
        severity: "low",
        description: "Allergic reaction to environmental allergens like pollen.",
        recommendations: [
          "Avoid known allergens",
          "Use antihistamines",
          "Keep windows closed during high pollen days",
          "Consider allergy testing",
        ],
      },
      {
        condition: "Viral Infection",
        probability: 45,
        severity: "medium",
        description: "General viral infection that may require monitoring.",
        recommendations: [
          "Monitor symptoms closely",
          "Rest and stay hydrated",
          "Consult a healthcare provider if symptoms persist",
          "Avoid contact with others to prevent spread",
        ],
      },
    ]

    setResults(mockResults)
    setIsAnalyzing(false)
    setShowResults(true)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "text-green-400"
      case "medium":
        return "text-yellow-400"
      case "high":
        return "text-red-400"
      default:
        return "text-muted-foreground"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "low":
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case "medium":
        return <Clock className="w-4 h-4 text-yellow-400" />
      case "high":
        return <AlertTriangle className="w-4 h-4 text-red-400" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4 glow-effect">
            <Brain className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">{t("symptomChecker")}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("symptomCheckerDesc")}</p>
        </div>

        {!showResults ? (
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle>{t("describeSymptoms")}</CardTitle>
              <CardDescription>
                Please provide detailed information about your symptoms for accurate analysis.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="symptoms">{t("symptomsDescription")}</Label>
                <Textarea
                  id="symptoms"
                  placeholder={t("symptomsPlaceholder")}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="bg-input border-border focus:ring-ring min-h-[120px]"
                />
              </div>

              <div className="space-y-2">
                <Label>{t("uploadImages")}</Label>
                <p className="text-sm text-muted-foreground mb-3">{t("uploadImagesDesc")}</p>
                <ImageUpload onImagesChange={setImages} maxImages={3} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">{t("duration")}</Label>
                  <Select value={duration} onValueChange={setDuration}>
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder={t("howLong")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hours">{t("fewHours")}</SelectItem>
                      <SelectItem value="1-2days">{t("oneTwoDays")}</SelectItem>
                      <SelectItem value="3-7days">{t("threeSeven")}</SelectItem>
                      <SelectItem value="1-2weeks">{t("oneTwo")}</SelectItem>
                      <SelectItem value="longer">{t("longer")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="severity">{t("severity")}</Label>
                  <Select value={severity} onValueChange={setSeverity}>
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder={t("howSevere")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mild">{t("mild")}</SelectItem>
                      <SelectItem value="moderate">{t("moderate")}</SelectItem>
                      <SelectItem value="severe">{t("severe")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age">{t("age")}</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder={t("yourAge")}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="bg-input border-border focus:ring-ring"
                  />
                </div>
              </div>

              <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-secondary mt-0.5" />
                  <div>
                    <h4 className="font-medium text-foreground mb-1">{t("importantDisclaimer")}</h4>
                    <p className="text-sm text-muted-foreground">{t("disclaimerText")}</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={!symptoms || !duration || !severity || !age || isAnalyzing}
                className="w-full glow-effect"
              >
                {isAnalyzing ? (
                  <>
                    <Brain className="w-4 h-4 mr-2 animate-pulse" />
                    {t("analyzingSymptoms")}
                  </>
                ) : (
                  <>
                    {t("analyzeSymptoms")}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card className="bg-card/50 backdrop-blur-sm border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-primary" />
                  <span>{t("aiAnalysisResults")}</span>
                </CardTitle>
                <CardDescription>{t("basedOnSymptoms")}</CardDescription>
              </CardHeader>
            </Card>

            {results.map((result, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      {getSeverityIcon(result.severity)}
                      <span>{result.condition}</span>
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className={getSeverityColor(result.severity)}>
                        {result.severity.toUpperCase()}
                      </Badge>
                      <span className="text-sm font-medium text-foreground">{result.probability}% match</span>
                    </div>
                  </div>
                  <Progress value={result.probability} className="w-full" />
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{result.description}</p>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">{t("recommendations")}:</h4>
                    <ul className="space-y-1">
                      {result.recommendations.map((rec, recIndex) => (
                        <li key={recIndex} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => setShowResults(false)} variant="outline" className="flex-1 bg-transparent">
                {t("checkNewSymptoms")}
              </Button>
              <Button className="flex-1 glow-effect">{t("bookConsultation")}</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
