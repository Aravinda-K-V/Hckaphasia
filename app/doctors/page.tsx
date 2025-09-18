"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MapPin, Clock, Video, MessageSquare, Search } from "lucide-react"

interface Doctor {
  id: string
  name: string
  specialization: string
  rating: number
  reviewCount: number
  experience: number
  location: string
  languages: string[]
  availability: "available" | "busy" | "offline"
  consultationFee: number
  avatar?: string
  bio: string
  education: string
}

const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialization: "Cardiology",
    rating: 4.9,
    reviewCount: 127,
    experience: 12,
    location: "New York, NY",
    languages: ["English", "Spanish"],
    availability: "available",
    consultationFee: 150,
    bio: "Specialized in cardiovascular diseases with extensive experience in telemedicine consultations.",
    education: "MD from Harvard Medical School",
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialization: "Dermatology",
    rating: 4.8,
    reviewCount: 89,
    experience: 8,
    location: "Los Angeles, CA",
    languages: ["English", "Mandarin"],
    availability: "available",
    consultationFee: 120,
    bio: "Expert in skin conditions and cosmetic dermatology with a focus on patient-centered care.",
    education: "MD from Stanford University",
  },
  {
    id: "3",
    name: "Dr. Emma Wilson",
    specialization: "Internal Medicine",
    rating: 4.7,
    reviewCount: 156,
    experience: 15,
    location: "Chicago, IL",
    languages: ["English", "French"],
    availability: "busy",
    consultationFee: 130,
    bio: "General internal medicine physician with expertise in chronic disease management.",
    education: "MD from Johns Hopkins University",
  },
  {
    id: "4",
    name: "Dr. Robert Brown",
    specialization: "Psychiatry",
    rating: 4.9,
    reviewCount: 203,
    experience: 20,
    location: "Boston, MA",
    languages: ["English"],
    availability: "available",
    consultationFee: 180,
    bio: "Mental health specialist with focus on anxiety, depression, and cognitive behavioral therapy.",
    education: "MD from Yale School of Medicine",
  },
]

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialization, setSelectedSpecialization] = useState("all")
  const [selectedAvailability, setSelectedAvailability] = useState("all")

  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialization = selectedSpecialization === "all" || doctor.specialization === selectedSpecialization
    const matchesAvailability = selectedAvailability === "all" || doctor.availability === selectedAvailability
    return matchesSearch && matchesSpecialization && matchesAvailability
  })

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
      />
    ))
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "available":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "busy":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "offline":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Find Expert Doctors</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect with certified healthcare professionals for consultations, prescriptions, and medical advice.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="bg-card/50 backdrop-blur-sm border-border mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search doctors by name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-input border-border"
                />
              </div>
              <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                <SelectTrigger className="w-full md:w-48 bg-input border-border">
                  <SelectValue placeholder="Specialization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specializations</SelectItem>
                  <SelectItem value="Cardiology">Cardiology</SelectItem>
                  <SelectItem value="Dermatology">Dermatology</SelectItem>
                  <SelectItem value="Internal Medicine">Internal Medicine</SelectItem>
                  <SelectItem value="Psychiatry">Psychiatry</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
                <SelectTrigger className="w-full md:w-48 bg-input border-border">
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  <SelectItem value="available">Available Now</SelectItem>
                  <SelectItem value="busy">Busy</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredDoctors.map((doctor) => (
            <Card
              key={doctor.id}
              className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300"
            >
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={doctor.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary/20 text-primary text-lg">
                      {doctor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-xl">{doctor.name}</CardTitle>
                      <Badge className={getAvailabilityColor(doctor.availability)}>
                        {doctor.availability.toUpperCase()}
                      </Badge>
                    </div>
                    <CardDescription className="text-secondary font-medium mb-2">
                      {doctor.specialization}
                    </CardDescription>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        {renderStars(doctor.rating)}
                        <span className="ml-1">
                          {doctor.rating} ({doctor.reviewCount} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{doctor.bio}</p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{doctor.experience} years exp.</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{doctor.location}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Languages:</p>
                  <div className="flex flex-wrap gap-1">
                    {doctor.languages.map((lang) => (
                      <Badge key={lang} variant="outline" className="text-xs">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Consultation Fee</p>
                    <p className="text-lg font-bold text-foreground">${doctor.consultationFee}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button size="sm" className="glow-effect" disabled={doctor.availability === "offline"}>
                      <Video className="w-4 h-4 mr-2" />
                      {doctor.availability === "available" ? "Book Now" : "Schedule"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardContent className="text-center py-12">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No doctors found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria or filters.</p>
            </CardContent>
          </Card>
        )}

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-border mt-12">
          <CardContent className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Can't find the right doctor?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Our AI-powered matching system can help you find the perfect healthcare provider based on your specific
              needs and preferences.
            </p>
            <Button className="glow-effect">Get AI Doctor Recommendations</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
