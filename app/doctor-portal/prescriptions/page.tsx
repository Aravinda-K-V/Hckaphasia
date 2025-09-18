"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, X, Pill, User } from "lucide-react"

interface PrescriptionReview {
  id: string
  patientName: string
  patientAge: number
  symptoms: string
  aiRecommendation: {
    medication: string
    dosage: string
    frequency: string
    duration: string
  }
  aiConfidence: number
  timestamp: string
  status: "pending" | "approved" | "rejected"
}

const mockPrescriptions: PrescriptionReview[] = [
  {
    id: "1",
    patientName: "John Smith",
    patientAge: 42,
    symptoms: "Persistent headache, mild fever, fatigue for 3 days",
    aiRecommendation: {
      medication: "Ibuprofen",
      dosage: "400mg",
      frequency: "Every 6-8 hours",
      duration: "5-7 days",
    },
    aiConfidence: 85,
    timestamp: "2024-01-15 14:30",
    status: "pending",
  },
  {
    id: "2",
    patientName: "Lisa Wilson",
    patientAge: 28,
    symptoms: "Sore throat, difficulty swallowing, swollen lymph nodes",
    aiRecommendation: {
      medication: "Amoxicillin",
      dosage: "500mg",
      frequency: "Every 8 hours",
      duration: "7 days",
    },
    aiConfidence: 92,
    timestamp: "2024-01-15 13:15",
    status: "pending",
  },
  {
    id: "3",
    patientName: "Robert Brown",
    patientAge: 55,
    symptoms: "Lower back pain, muscle stiffness after physical activity",
    aiRecommendation: {
      medication: "Naproxen",
      dosage: "220mg",
      frequency: "Every 12 hours",
      duration: "10 days",
    },
    aiConfidence: 78,
    timestamp: "2024-01-15 12:00",
    status: "approved",
  },
]

export default function DoctorPrescriptionsPage() {
  const [selectedTab, setSelectedTab] = useState("pending")
  const [reviewNotes, setReviewNotes] = useState<{ [key: string]: string }>({})

  const filteredPrescriptions = mockPrescriptions.filter((prescription) => {
    return selectedTab === "all" || prescription.status === selectedTab
  })

  const handleApprove = (id: string) => {
    // Handle prescription approval
    console.log("Approved prescription:", id)
  }

  const handleReject = (id: string) => {
    // Handle prescription rejection
    console.log("Rejected prescription:", id)
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-400"
    if (confidence >= 75) return "text-yellow-400"
    return "text-red-400"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "approved":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "rejected":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Prescription Reviews</h1>
          <p className="text-muted-foreground">Review and validate AI-generated prescriptions.</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-card/50 border border-border">
            <TabsTrigger value="pending">Pending Review</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedTab} className="space-y-6">
            {filteredPrescriptions.map((prescription) => (
              <Card key={prescription.id} className="bg-card/50 backdrop-blur-sm border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {prescription.patientName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{prescription.patientName}</CardTitle>
                        <CardDescription>
                          Age: {prescription.patientAge} • {prescription.timestamp}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">AI Confidence</p>
                        <p className={`text-lg font-bold ${getConfidenceColor(prescription.aiConfidence)}`}>
                          {prescription.aiConfidence}%
                        </p>
                      </div>
                      <Badge className={getStatusColor(prescription.status)}>{prescription.status.toUpperCase()}</Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center">
                      <User className="w-4 h-4 mr-2" />
                      Patient Symptoms
                    </h4>
                    <p className="text-muted-foreground bg-muted/20 p-3 rounded-lg">{prescription.symptoms}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-3 flex items-center">
                      <Pill className="w-4 h-4 mr-2" />
                      AI Prescription Recommendation
                    </h4>
                    <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 space-y-3">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-foreground">Medication:</span>
                          <p className="text-secondary">{prescription.aiRecommendation.medication}</p>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Dosage:</span>
                          <p className="text-muted-foreground">{prescription.aiRecommendation.dosage}</p>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Frequency:</span>
                          <p className="text-muted-foreground">{prescription.aiRecommendation.frequency}</p>
                        </div>
                        <div>
                          <span className="font-medium text-foreground">Duration:</span>
                          <p className="text-muted-foreground">{prescription.aiRecommendation.duration}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {prescription.status === "pending" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Review Notes</label>
                        <Textarea
                          placeholder="Add your professional review notes..."
                          value={reviewNotes[prescription.id] || ""}
                          onChange={(e) => setReviewNotes((prev) => ({ ...prev, [prescription.id]: e.target.value }))}
                          className="bg-input border-border focus:ring-ring"
                        />
                      </div>

                      <div className="flex space-x-3">
                        <Button
                          onClick={() => handleApprove(prescription.id)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve Prescription
                        </Button>
                        <Button onClick={() => handleReject(prescription.id)} variant="destructive" className="flex-1">
                          <X className="w-4 h-4 mr-2" />
                          Reject Prescription
                        </Button>
                      </div>
                    </div>
                  )}

                  {prescription.status !== "pending" && (
                    <div className="bg-muted/20 p-3 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        Status: <span className="font-medium text-foreground">{prescription.status}</span> on{" "}
                        {prescription.timestamp}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {filteredPrescriptions.length === 0 && (
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardContent className="text-center py-12">
              <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No prescriptions found</h3>
              <p className="text-muted-foreground">No prescriptions match the current filter.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
