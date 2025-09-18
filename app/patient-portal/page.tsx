"use client"

import { Navigation } from "@/components/navigation"
import { EmergencySOSButton } from "@/components/emergency-sos-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Pill, Calendar, FileText, Star, Users, Activity, Play, Languages, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function PatientPortalPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <EmergencySOSButton />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Patient Portal</h1>
          <p className="text-muted-foreground">Welcome back! Access your healthcare tools and information.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-red-500/10 backdrop-blur-sm border-red-500/30 hover:bg-red-500/20 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <CardTitle className="text-red-400">Emergency SOS</CardTitle>
              <CardDescription>Get immediate help and share your location with emergency services.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-red-500 hover:bg-red-600">
                <Link href="/emergency">Emergency Help</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>AI Symptom Checker</CardTitle>
              <CardDescription>Get instant analysis of your symptoms with our advanced AI.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/symptom-checker">Start Symptom Check</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <Pill className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle>Prescription Generator</CardTitle>
              <CardDescription>Generate AI-powered prescription recommendations.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/prescription-generator">Generate Prescription</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <Play className="w-6 h-6 text-purple-400" />
              </div>
              <CardTitle>Health Education Videos</CardTitle>
              <CardDescription>AI-generated personalized health education content.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/health-education">Watch Videos</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                <Languages className="w-6 h-6 text-cyan-400" />
              </div>
              <CardTitle>Medical Translator</CardTitle>
              <CardDescription>Real-time translation for medical consultations and communication.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/translator">Start Translating</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Book Appointment</CardTitle>
              <CardDescription>Schedule a consultation with our expert doctors.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/doctors">Book Now</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-primary" />
                <span>Medical Records</span>
              </CardTitle>
              <CardDescription>Access your complete medical history and reports.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-sm">Recent Lab Results</span>
                  <span className="text-xs text-muted-foreground">2 days ago</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-sm">Prescription History</span>
                  <span className="text-xs text-muted-foreground">1 week ago</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm">Consultation Notes</span>
                  <span className="text-xs text-muted-foreground">2 weeks ago</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                View All Records
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5 text-secondary" />
                <span>Health Dashboard</span>
              </CardTitle>
              <CardDescription>Monitor your health metrics and progress.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Blood Pressure</span>
                  <span className="text-sm font-medium text-green-400">120/80</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Heart Rate</span>
                  <span className="text-sm font-medium text-green-400">72 bpm</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Weight</span>
                  <span className="text-sm font-medium text-green-400">70 kg</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                Update Metrics
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Links */}
        <div className="mt-8 flex flex-wrap gap-4">
          <Button variant="outline" asChild>
            <Link href="/reviews">
              <Star className="w-4 h-4 mr-2" />
              View Reviews
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/doctors">
              <Users className="w-4 h-4 mr-2" />
              Find Doctors
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/translator">
              <Languages className="w-4 h-4 mr-2" />
              Medical Translator
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
