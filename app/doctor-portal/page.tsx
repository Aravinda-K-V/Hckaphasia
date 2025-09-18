"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, MessageSquare, TrendingUp, Pill, Activity, AlertTriangle } from "lucide-react"

export default function DoctorPortalPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Doctor Portal</h1>
          <p className="text-muted-foreground">Manage your patients and practice efficiently.</p>
        </div>

        {/* Emergency Alerts Section */}
        <div className="mb-8">
          <Card className="border-red-500/30 bg-red-500/5">
            <CardHeader>
              <CardTitle className="text-red-400 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5" />
                <span>Emergency Alerts</span>
              </CardTitle>
              <CardDescription className="text-red-300">
                Active emergency situations requiring immediate attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                  <div>
                    <p className="font-medium text-red-400">Sarah Johnson - Emergency SOS Activated</p>
                    <p className="text-sm text-red-300">Location: 123 Main St, Emergency Services Notified</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="destructive" className="animate-pulse">
                      ACTIVE
                    </Badge>
                    <Button size="sm" className="bg-red-500 hover:bg-red-600">
                      Respond
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-orange-500/10 rounded-lg border border-orange-500/20">
                  <div>
                    <p className="font-medium text-orange-400">Michael Chen - High Priority Symptoms</p>
                    <p className="text-sm text-orange-300">
                      AI Analysis: Severe chest pain, requires immediate attention
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-orange-500/20 text-orange-400">
                      HIGH PRIORITY
                    </Badge>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                </div>
              </div>
              <Button className="w-full mt-4 bg-red-500 hover:bg-red-600">View All Emergency Cases</Button>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">247</div>
              <p className="text-xs text-green-400 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Today's Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">8</div>
              <p className="text-xs text-muted-foreground mt-1">3 pending confirmations</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">15</div>
              <p className="text-xs text-secondary mt-1">AI prescriptions to validate</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Messages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">23</div>
              <p className="text-xs text-red-400 mt-1">2 emergency alerts, 5 urgent messages</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Today's Schedule</span>
              </CardTitle>
              <CardDescription>Your appointments for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">Routine Checkup</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">9:00 AM</p>
                    <Badge variant="secondary">Confirmed</Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Michael Chen</p>
                    <p className="text-sm text-muted-foreground">Follow-up</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">10:30 AM</p>
                    <Badge variant="outline">Pending</Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Emma Davis</p>
                    <p className="text-sm text-muted-foreground">Consultation</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">2:00 PM</p>
                    <Badge variant="secondary">Confirmed</Badge>
                  </div>
                </div>
              </div>
              <Button className="w-full mt-4 bg-transparent" variant="outline">
                View Full Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Pill className="w-5 h-5 text-secondary" />
                <span>AI Prescription Reviews</span>
              </CardTitle>
              <CardDescription>Validate AI-generated prescriptions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">John Smith</p>
                    <p className="text-sm text-muted-foreground">Hypertension medication</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Lisa Wilson</p>
                    <p className="text-sm text-muted-foreground">Antibiotic prescription</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Robert Brown</p>
                    <p className="text-sm text-muted-foreground">Pain management</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                </div>
              </div>
              <Button asChild className="w-full mt-4 glow-effect">
                <Link href="/doctor-portal/prescriptions">Review All Prescriptions</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Patient Management</CardTitle>
              <CardDescription>View and manage your patient records</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/doctor-portal/patients">Manage Patients</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle>Patient Messages</CardTitle>
              <CardDescription>Respond to patient inquiries and messages</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">View Messages</Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Analytics Dashboard</CardTitle>
              <CardDescription>View practice analytics and insights</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">View Analytics</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
