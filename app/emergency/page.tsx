"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/hooks/use-language"
import { AlertTriangle, Phone, MapPin, Shield, Zap, Users, Activity } from "lucide-react"

interface LocationData {
  latitude: number
  longitude: number
  accuracy: number
  timestamp: number
}

interface EmergencyContact {
  name: string
  phone: string
  relation: string
  priority: number
}

export default function EmergencyPage() {
  const { t } = useLanguage()
  const [location, setLocation] = useState<LocationData | null>(null)
  const [isTracking, setIsTracking] = useState(false)
  const [emergencyActive, setEmergencyActive] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [sosPressed, setSosPressed] = useState(false)

  const emergencyContacts: EmergencyContact[] = [
    { name: "Emergency Services", phone: "911", relation: "Emergency", priority: 1 },
    { name: "Dr. Sarah Johnson", phone: "+1-555-0123", relation: "Primary Doctor", priority: 2 },
    { name: "John Doe", phone: "+1-555-0456", relation: "Emergency Contact", priority: 3 },
    { name: "Jane Doe", phone: "+1-555-0789", relation: "Family", priority: 4 },
  ]

  // Get current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.")
      return
    }

    setIsTracking(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const locationData: LocationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: Date.now(),
        }
        setLocation(locationData)
        setIsTracking(false)
      },
      (error) => {
        console.error("Error getting location:", error)
        setIsTracking(false)
        alert("Unable to get your location. Please enable location services.")
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }

  // SOS Button Handler
  const handleSOSPress = () => {
    setSosPressed(true)
    setCountdown(5)

    // Start countdown
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          activateEmergency()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const cancelSOS = () => {
    setSosPressed(false)
    setCountdown(0)
  }

  const activateEmergency = () => {
    setEmergencyActive(true)
    setSosPressed(false)

    // Get location immediately
    getCurrentLocation()

    // Simulate emergency services notification
    console.log("[v0] Emergency activated - notifying services")

    // In a real app, this would:
    // 1. Send location to emergency services
    // 2. Notify emergency contacts
    // 3. Start continuous location tracking
    // 4. Connect to emergency dispatcher
  }

  useEffect(() => {
    // Auto-get location on page load
    getCurrentLocation()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Emergency Header */}
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Emergency SOS</h1>
          <p className="text-muted-foreground">Get immediate help when you need it most</p>
        </div>

        {/* Emergency Status */}
        {emergencyActive && (
          <Card className="mb-8 border-red-500 bg-red-500/10">
            <CardHeader>
              <CardTitle className="text-red-400 flex items-center space-x-2">
                <Zap className="w-5 h-5" />
                <span>EMERGENCY ACTIVE</span>
              </CardTitle>
              <CardDescription className="text-red-300">
                Emergency services have been notified. Help is on the way.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <Badge variant="destructive" className="animate-pulse">
                  ACTIVE
                </Badge>
                <span className="text-sm text-muted-foreground">Started at {new Date().toLocaleTimeString()}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* SOS Button */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-center">Emergency SOS Button</CardTitle>
            <CardDescription className="text-center">
              Press and hold for 5 seconds to activate emergency services
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            {sosPressed ? (
              <div className="space-y-4">
                <div className="text-6xl font-bold text-red-400 animate-pulse">{countdown}</div>
                <p className="text-red-400">Activating emergency services...</p>
                <Button
                  onClick={cancelSOS}
                  variant="outline"
                  className="bg-transparent border-red-500 text-red-400 hover:bg-red-500/10"
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                onClick={handleSOSPress}
                disabled={emergencyActive}
                className="w-32 h-32 rounded-full bg-red-500 hover:bg-red-600 text-white text-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col items-center">
                  <AlertTriangle className="w-8 h-8 mb-2" />
                  SOS
                </div>
              </Button>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Location Tracking */}
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Location Tracking</span>
              </CardTitle>
              <CardDescription>Your current location for emergency services</CardDescription>
            </CardHeader>
            <CardContent>
              {location ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      <MapPin className="w-3 h-3 mr-1" />
                      Located
                    </Badge>
                    <span className="text-sm text-muted-foreground">Accuracy: ±{Math.round(location.accuracy)}m</span>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Latitude:</span>
                      <span className="text-sm font-mono">{location.latitude.toFixed(6)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Longitude:</span>
                      <span className="text-sm font-mono">{location.longitude.toFixed(6)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Updated:</span>
                      <span className="text-sm">{new Date(location.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>

                  <Button
                    onClick={getCurrentLocation}
                    disabled={isTracking}
                    variant="outline"
                    className="w-full bg-transparent"
                  >
                    {isTracking ? "Getting Location..." : "Update Location"}
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 bg-muted/50 rounded-full flex items-center justify-center mx-auto">
                    <MapPin className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">Location not available</p>
                  <Button onClick={getCurrentLocation} disabled={isTracking} className="w-full">
                    {isTracking ? "Getting Location..." : "Get My Location"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-secondary" />
                <span>Emergency Contacts</span>
              </CardTitle>
              <CardDescription>Contacts that will be notified in an emergency</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{contact.name}</p>
                      <p className="text-sm text-muted-foreground">{contact.relation}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        Priority {contact.priority}
                      </Badge>
                      <Button size="sm" variant="outline">
                        <Phone className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                Manage Contacts
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Emergency Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Medical Alert</CardTitle>
              <CardDescription>Share critical medical information with responders</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                View Medical Profile
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle>Family Notification</CardTitle>
              <CardDescription>Automatically notify family members and contacts</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                Configure Alerts
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Health Monitoring</CardTitle>
              <CardDescription>Continuous monitoring during emergency situations</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                Start Monitoring
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
