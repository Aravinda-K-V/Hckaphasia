"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Pill, AlertTriangle, CheckCircle, Clock, FileText, User } from "lucide-react"

interface Medication {
  name: string
  dosage: string
  frequency: string
  duration: string
  instructions: string
  sideEffects: string[]
}

interface PrescriptionResult {
  medications: Medication[]
  generalInstructions: string[]
  warnings: string[]
  followUp: string
}

export default function PrescriptionGeneratorPage() {
  const [symptoms, setSymptoms] = useState("")
  const [medicalHistory, setMedicalHistory] = useState("")
  const [allergies, setAllergies] = useState("")
  const [age, setAge] = useState("")
  const [weight, setWeight] = useState("")
  const [gender, setGender] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [prescription, setPrescription] = useState<PrescriptionResult | null>(null)
  const [showResults, setShowResults] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)
    setShowResults(false)

    // Simulate AI prescription generation
    await new Promise((resolve) => setTimeout(resolve, 4000))

    // Mock AI-generated prescription
    const mockPrescription: PrescriptionResult = {
      medications: [
        {
          name: "Ibuprofen",
          dosage: "400mg",
          frequency: "Every 6-8 hours",
          duration: "5-7 days",
          instructions: "Take with food to reduce stomach irritation",
          sideEffects: ["Stomach upset", "Dizziness", "Headache"],
        },
        {
          name: "Acetaminophen",
          dosage: "500mg",
          frequency: "Every 4-6 hours",
          duration: "As needed",
          instructions: "Do not exceed 4000mg in 24 hours",
          sideEffects: ["Rare when used as directed", "Liver damage with overdose"],
        },
      ],
      generalInstructions: [
        "Take medications with plenty of water",
        "Complete the full course even if feeling better",
        "Avoid alcohol while taking these medications",
        "Monitor for any adverse reactions",
      ],
      warnings: [
        "Do not exceed recommended dosages",
        "Consult doctor if symptoms worsen or persist beyond 7 days",
        "Stop medication and seek immediate medical attention if severe allergic reaction occurs",
      ],
      followUp: "Schedule a follow-up appointment in 1 week if symptoms persist or worsen.",
    }

    setPrescription(mockPrescription)
    setIsGenerating(false)
    setShowResults(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-full mb-4 glow-effect">
            <Pill className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">AI Prescription Generator</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Generate AI-powered prescription recommendations based on your symptoms and medical history.
          </p>
        </div>

        {!showResults ? (
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle>Medical Information</CardTitle>
              <CardDescription>
                Please provide comprehensive medical information for accurate prescription generation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="symptoms">Current Symptoms</Label>
                <Textarea
                  id="symptoms"
                  placeholder="Describe your current symptoms in detail..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="bg-input border-border focus:ring-ring min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medicalHistory">Medical History</Label>
                <Textarea
                  id="medicalHistory"
                  placeholder="List any chronic conditions, previous surgeries, or ongoing treatments..."
                  value={medicalHistory}
                  onChange={(e) => setMedicalHistory(e.target.value)}
                  className="bg-input border-border focus:ring-ring min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergies">Known Allergies</Label>
                <Input
                  id="allergies"
                  placeholder="List any drug allergies or food allergies..."
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  className="bg-input border-border focus:ring-ring"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Your age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="bg-input border-border focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="Your weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="bg-input border-border focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={gender} onValueChange={setGender}>
                    <SelectTrigger className="bg-input border-border">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Medical Disclaimer</h4>
                    <p className="text-sm text-muted-foreground">
                      This AI-generated prescription is for informational purposes only and must be reviewed and
                      validated by a licensed healthcare provider before use. Never self-medicate based on AI
                      recommendations alone.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!symptoms || !age || !weight || !gender || isGenerating}
                className="w-full glow-effect"
              >
                {isGenerating ? (
                  <>
                    <Pill className="w-4 h-4 mr-2 animate-pulse" />
                    Generating Prescription...
                  </>
                ) : (
                  <>
                    Generate AI Prescription
                    <FileText className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ) : (
          prescription && (
            <div className="space-y-6">
              <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-secondary" />
                    <span>AI-Generated Prescription</span>
                  </CardTitle>
                  <CardDescription>
                    This prescription requires validation by a licensed healthcare provider.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>
                        Patient: {age} years old, {gender}, {weight}kg
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>Generated: {new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardHeader>
                  <CardTitle>Prescribed Medications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {prescription.medications.map((med, index) => (
                    <div key={index} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-foreground">{med.name}</h3>
                        <Badge variant="outline" className="text-secondary">
                          {med.dosage}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-foreground">Frequency:</span>
                          <span className="ml-2 text-muted-foreground">{med.frequency}</span>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Duration:</span>
                          <span className="ml-2 text-muted-foreground">{med.duration}</span>
                        </div>
                      </div>

                      <div>
                        <span className="font-medium text-foreground">Instructions:</span>
                        <p className="text-muted-foreground mt-1">{med.instructions}</p>
                      </div>

                      <div>
                        <span className="font-medium text-foreground">Possible Side Effects:</span>
                        <ul className="mt-1 space-y-1">
                          {med.sideEffects.map((effect, effectIndex) => (
                            <li key={effectIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                              <span>{effect}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {index < prescription.medications.length - 1 && <Separator />}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardHeader>
                  <CardTitle>General Instructions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {prescription.generalInstructions.map((instruction, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-destructive/10 border-destructive/20 border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-destructive">
                    <AlertTriangle className="w-5 h-5" />
                    <span>Important Warnings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {prescription.warnings.map((warning, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                        <span className="text-destructive-foreground">{warning}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-secondary/10 border-secondary/20 border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-secondary">
                    <Clock className="w-5 h-5" />
                    <span>Follow-up</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{prescription.followUp}</p>
                </CardContent>
              </Card>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={() => setShowResults(false)} variant="outline" className="flex-1 bg-transparent">
                  Generate New Prescription
                </Button>
                <Button className="flex-1 glow-effect">Send to Doctor for Validation</Button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}
