"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedCounter } from "@/components/animated-counter"
import { Activity, Brain, Pill, Shield, Clock, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background particle-bg">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-4 py-2 mb-8 slide-in-up">
            <Activity className="w-4 h-4 text-primary pulse-neon" />
            <span className="text-sm text-muted-foreground">Next-Gen Healthcare Technology</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance slide-in-up stagger-1">
            The Future of <span className="gradient-text">Telemedicine</span> is Here
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty slide-in-up stagger-2">
            Experience revolutionary AI-powered healthcare with our advanced symptom checker, prescription generator,
            and seamless doctor consultations.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="slide-in-up stagger-1">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                <AnimatedCounter end={95} suffix="%" />
              </div>
              <p className="text-muted-foreground">Data Privacy</p>
            </div>
            <div className="slide-in-up stagger-2">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                <AnimatedCounter end={95} suffix="%" />
              </div>
              <p className="text-muted-foreground">AI Accuracy</p>
            </div>
            <div className="slide-in-up stagger-3">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                <AnimatedCounter end={25} suffix="+" />
              </div>
              <p className="text-muted-foreground">Expert Doctors</p>
            </div>
            <div className="slide-in-up stagger-4">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                <AnimatedCounter end={24} suffix="/7" />
              </div>
              <p className="text-muted-foreground">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 matrix-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 slide-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Powered by Advanced AI</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our cutting-edge technology brings you the most accurate and efficient healthcare solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover-glow card-entrance stagger-1">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 float-animation">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Symptom Checker</CardTitle>
                <CardDescription>
                  Advanced AI analyzes your symptoms and provides accurate preliminary diagnoses.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover-glow card-entrance stagger-2">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 float-animation stagger-1">
                  <Pill className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Smart Prescriptions</CardTitle>
                <CardDescription>
                  AI-generated prescription recommendations validated by certified doctors.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover-glow card-entrance stagger-3">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 float-animation stagger-2">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Secure & Private</CardTitle>
                <CardDescription>
                  End-to-end encryption ensures your medical data remains completely private.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover-glow card-entrance stagger-4">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 float-animation stagger-3">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>24/7 Availability</CardTitle>
                <CardDescription>
                  Access healthcare services anytime, anywhere with our round-the-clock platform.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover-glow card-entrance stagger-5">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 float-animation stagger-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Expert Doctors</CardTitle>
                <CardDescription>
                  Connect with certified healthcare professionals from around the world.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 hover-glow card-entrance stagger-6">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 float-animation stagger-5">
                  <Activity className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Real-time Monitoring</CardTitle>
                <CardDescription>
                  Track your health metrics and receive instant alerts for any concerns.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto text-center slide-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Transform Your Healthcare Experience?
          </h2>
        </div>
      </section>
    </div>
  )
}
