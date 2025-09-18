"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Shield, Clock, Users, Zap, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-4 py-2 mb-8">
            <Heart className="w-4 h-4 text-primary pulse-neon" />
            <span className="text-sm text-muted-foreground">Revolutionizing Healthcare with AI</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">MediCore</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            The future of healthcare by combining cutting-edge artificial intelligence with
            compassionate medical care to make quality healthcare accessible to everyone, everywhere.
          </p>
        </div>

        {/* Mission Section */}
        <Card className="bg-card/50 backdrop-blur-sm border-border mb-12">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                To democratize healthcare by leveraging AI technology to provide accurate, accessible, and affordable
                medical services while maintaining the highest data privacy.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Advanced AI Technology</CardTitle>
              <CardDescription>
                AI algorithms analyze the symptoms and medical data , providing reliable
                preliminary diagnoses and treatment recommendations.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle>Privacy & Security</CardTitle>
              <CardDescription>
                End-to-end encryption and HIPAA compliance ensure your medical data remains completely private and
                secure at all times.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>24/7 Availability</CardTitle>
              <CardDescription>
                Access healthcare services anytime, anywhere. Our AI systems and on-call doctors are available
                round-the-clock for your medical needs.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle>Expert Medical Team</CardTitle>
              <CardDescription>
                Our network of certified healthcare professionals validates all AI recommendations and provides
                personalized care tailored to your needs.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Instant Results</CardTitle>
              <CardDescription>
                Get preliminary diagnoses in seconds and prescription recommendations in minutes, dramatically reducing
                wait times for medical care.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover:glow-effect">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle>Patient-Centered Care</CardTitle>
              <CardDescription>
                Every feature is designed with patient experience in mind, ensuring compassionate, personalized
                healthcare that puts your wellbeing first.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Stats Section */}
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-border mb-12">
          <CardContent className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-foreground mb-2">90%</div>
                <p className="text-muted-foreground">Data security and privacy</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground mb-2">95%</div>
                <p className="text-muted-foreground">AI Accuracy Rate</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground mb-2">25+</div>
                <p className="text-muted-foreground">Expert Doctors</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground mb-2">24/7</div>
                <p className="text-muted-foreground">Support Available</p>
              </div>
            </div>
          </CardContent>
        </Card>


        {/* Vision Section */}
        <Card className="bg-card/50 backdrop-blur-sm border-border">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Vision</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
              We envision a world where quality healthcare is not a privilege but a fundamental right. Through
              innovative AI technology and compassionate care, we're building a future where everyone has access to
              expert medical guidance, regardless of location or economic status.
            </p>
            <div className="inline-flex items-center space-x-2 text-primary">
              <Heart className="w-5 h-5" />
              <span className="font-medium">Healthcare for All, Powered by AI</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
